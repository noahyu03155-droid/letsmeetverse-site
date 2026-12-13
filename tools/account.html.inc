<div class="panel">
      <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); background: rgba(255,255,255,0.08); border-radius: 999px; padding: 4px" role="tablist" aria-label="{{account}}">
        <button type="button" role="tab" id="tab-login" aria-selected="true" aria-controls="pane-login" tabindex="0">{{login}}</button>
        <button type="button" role="tab" id="tab-invite" aria-selected="false" aria-controls="pane-invite" tabindex="-1">{{code}}</button>
      </div>

      <div id="pane-login" role="tabpanel" aria-labelledby="tab-login">
        <form style="display: flex; flex-direction: column; gap: 16px" method="post" novalidate data-account="login">
          <h1>{{welcome}}</h1>
          <div style="display: flex; flex-direction: column; gap: 6px">
            <label for="login-user" style="font-size: 14px; font-weight: 600">{{email}}</label>
            <input id="login-user" class="fld" type="email" autocomplete="email" name="username" required="required">
          </div>
          <div style="display: flex; flex-direction: column; gap: 6px">
            <div class="password-row">
              <label for="login-password" style="font-size: 14px; font-weight: 600">{{password}}</label>
              <a href="mailto:noahyu0315@gmail.com" style="font-size: 13px">{{forgot}}</a>
            </div>
            <input id="login-password" class="fld" type="password" autocomplete="current-password" name="password" required="required">
          </div>
          <button type="submit" class="button" style="margin-top: 6px">{{login}}</button>
          <p style="margin: 0; font-size: 14px; color: rgba(255,255,255,0.8); text-align: center"><a href="{{base}}#preregister">{{join}}</a></p>
        </form>
      </div>

      <div id="pane-invite" hidden role="tabpanel" aria-labelledby="tab-invite">
        <form style="display: flex; flex-direction: column; gap: 16px" method="post" novalidate data-account="invite">
          <h1>{{got}}</h1>
          <p style="margin: 0; font-size: 15px; line-height: 1.55; color: rgba(255,255,255,0.85)">{{instructions}}</p>
          <div style="display: flex; flex-direction: column; gap: 6px">
            <label for="register-code" style="font-size: 14px; font-weight: 600">{{code}}</label>
            <input id="register-code" class="fld" type="text" style="font-size: 18px; letter-spacing: 3px; text-transform: uppercase" name="code" required="required" maxlength="64">
          </div>
          <div style="display: flex; flex-direction: column; gap: 6px">
            <label for="register-email" style="font-size: 14px; font-weight: 600">{{email}}</label>
            <input id="register-email" class="fld" type="email" autocomplete="email" name="email" required="required" maxlength="160">
          </div>
          <label style="display: flex; gap: 10px; align-items: flex-start; font-size: 14px; line-height: 1.45; color: rgba(255,255,255,0.88)"><input type="checkbox" style="width: 18px; height: 18px; margin-top: 2px; accent-color: var(--rose)" required="required"> <span>{{rules}}</span></label>
          <fieldset id="account-details" hidden disabled><legend>{{details}}</legend>
            <label for="register-user">{{user}}</label><input class="fld" id="register-user" name="username" autocomplete="username" required minlength="3" maxlength="16" pattern="[a-zA-Z0-9_]{3,16}" aria-describedby="username-help"><small id="username-help">{{username}}</small>
            <label for="register-name">{{display}}</label><input class="fld" id="register-name" name="name" autocomplete="nickname" maxlength="12" required>
            <label for="register-password">{{password}}</label><input class="fld" id="register-password" name="password" type="password" autocomplete="new-password" minlength="6" maxlength="64" required>
          </fieldset>
          <button type="submit" class="button">
            <span class="continue">{{nextStep}}</span>
            <span class="create">{{create}}</span>
          </button>
        </form>
      </div>

      <div class="result"><p id="account-status" role="status"></p><button hidden type="button" id="account-signout">{{logout}}</button></div>
</div>