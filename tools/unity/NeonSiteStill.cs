// Editor-only still export for the licensed Unity capture project (URP 17).
using System;
using System.IO;
using UnityEditor;
using UnityEngine;
using UnityEngine.Rendering;
using UnityEngine.Rendering.Universal;

public sealed class NeonSiteStill : EditorWindow
{
    private static readonly string[] Shots = {
        "hero", "floor-tall", "floor-wide", "pier-dusk", "broadway-day", "icecream", "lawn", "loft"
    };
    private int shot;
    private Camera source;
    private bool useSceneView;

    [MenuItem("Tools/LetsMeetVerse/Website still")]
    private static void Open() => GetWindow<NeonSiteStill>("Website still");

    private void OnGUI()
    {
        source = (Camera)EditorGUILayout.ObjectField("Game camera", source, typeof(Camera), true);
        useSceneView = EditorGUILayout.Toggle("Use Scene view framing", useSceneView);
        shot = EditorGUILayout.Popup("Photo", shot, Shots);
        Vector2Int size = shot switch {
            0 => new Vector2Int(1400, 1750),
            1 => new Vector2Int(1600, 2600),
            2 => new Vector2Int(3200, 2000),
            _ => new Vector2Int(1600, 1200)
        };
        using (new EditorGUI.DisabledScope(!EditorApplication.isPlaying))
        {
            if (!GUILayout.Button($"Save {size.x} × {size.y} PNG")) return;
        }
        try
        {
            Camera game = source != null ? source : Camera.main;
            if (game == null || !game.isActiveAndEnabled || !game.gameObject.scene.isLoaded)
                throw new InvalidOperationException("Select the live player camera.");
            Camera frame = game;
            if (useSceneView)
            {
                var sceneView = SceneView.lastActiveSceneView;
                frame = sceneView != null ? sceneView.camera : null;
            }
            if (frame == null || frame.orthographic)
                throw new InvalidOperationException("Frame the shot with a perspective camera.");
            string path = EditorUtility.SaveFilePanel("Export Unity photograph", "", Shots[shot], "png");
            if (!string.IsNullOrEmpty(path)) Capture(game, frame, size, path);
        }
        catch (Exception error)
        {
            Debug.LogException(error);
            EditorUtility.DisplayDialog("Website still", error.Message, "OK");
        }
    }

    private static void Capture(Camera game, Camera frame, Vector2Int size, string path)
    {
        string quality = QualitySettings.names[QualitySettings.GetQualityLevel()];
        var pipeline = GraphicsSettings.currentRenderPipeline as UniversalRenderPipelineAsset;
        if ((quality != "PC" && quality != "High") || pipeline == null ||
            !Mathf.Approximately(pipeline.renderScale, 1f))
            throw new InvalidOperationException("Select the PC tier at native render scale.");
        var gameData = game.GetComponent<UniversalAdditionalCameraData>();
        if (gameData == null || !gameData.renderPostProcessing)
            throw new InvalidOperationException("Use the player camera with its approved URP post-processing.");

        var rig = new GameObject("Website still lens") { hideFlags = HideFlags.HideAndDontSave };
        var previousTarget = RenderTexture.active;
        RenderTexture target = null;
        Texture2D pixels = null;
        try
        {
            var lens = rig.AddComponent<Camera>();
            lens.CopyFrom(game);
            lens.enabled = false;
            // Framing may change. Renderer, volumes, culling layers and scene light come from play.
            var data = lens.GetUniversalAdditionalCameraData();
            EditorUtility.CopySerialized(gameData, data);
            data.renderType = CameraRenderType.Base;
            data.antialiasing = AntialiasingMode.SubpixelMorphologicalAntiAliasing;
            data.antialiasingQuality = AntialiasingQuality.High;
            lens.transform.SetPositionAndRotation(frame.transform.position, frame.transform.rotation);
            lens.allowDynamicResolution = false;
            lens.rect = new Rect(0f, 0f, 1f, 1f);
            lens.fieldOfView = frame.fieldOfView;
            lens.aspect = (float)size.x / size.y;
            lens.ResetWorldToCameraMatrix();
            lens.ResetProjectionMatrix();

            target = RenderTexture.GetTemporary(size.x, size.y, 24, RenderTextureFormat.ARGB32,
                RenderTextureReadWrite.sRGB, 1);
            lens.targetTexture = target;
            var request = new UniversalRenderPipeline.SingleCameraRequest { destination = target };
            if (!RenderPipeline.SupportsRenderRequest(lens, request))
                throw new InvalidOperationException("The active renderer cannot export a single camera.");
            RenderPipeline.SubmitRenderRequest(lens, request);
            RenderTexture.active = target;
            pixels = new Texture2D(size.x, size.y, TextureFormat.RGB24, false);
            pixels.ReadPixels(new Rect(0, 0, size.x, size.y), 0, 0, false);
            File.WriteAllBytes(path, pixels.EncodeToPNG());
            Debug.Log($"Website still saved: {path} ({size.x}×{size.y}, {quality}, SMAA High, " +
                $"{game.gameObject.scene.path}, {SystemInfo.graphicsDeviceName})");
        }
        finally
        {
            RenderTexture.active = previousTarget;
            DestroyImmediate(rig);
            if (target != null) RenderTexture.ReleaseTemporary(target);
            if (pixels != null) DestroyImmediate(pixels);
        }
    }
}
