<div class="panel">
      <div class="tabs" role="tablist" aria-label="{{account}}">
        <button type="button" role="tab" id="tab-login" aria-selected="true" aria-controls="pane-login" tabindex="0">{{login}}</button>
        <button type="button" role="tab" id="tab-invite" aria-selected="false" aria-controls="pane-invite" tabindex="-1">{{code}}</button>
      </div>

      <div id="pane-login" role="tabpanel" aria-labelledby="tab-login">
        <form method="post" novalidate data-account="login">
          <h1>{{welcome}}</h1>
          <div>
            <label for="login-user">{{player}}</label>
            <input id="login-user" class="fld" name="username" autocomplete="username" maxlength="32" required>
          </div>
          <div>
            <div class="password-row">
              <label for="login-password">{{password}}</label>
              <a href="#forgot">{{forgot}}</a>
            </div>
            <input id="login-password" class="fld" type="password" autocomplete="current-password" name="password" maxlength="64" required>
          </div>
          <button type="submit" class="button">{{login}}</button>
          <p><a href="{{base}}#preregister">{{join}}</a></p>
        </form>
      </div>

      <div id="pane-invite" hidden role="tabpanel" aria-labelledby="tab-invite">
        <form method="post" novalidate data-account="register">
          <h1>{{got}}</h1>
          <p>{{keyOnce}}</p>
          <div>
            <label for="register-code">{{code}}</label>
            <input id="register-code" class="fld" name="code" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX" maxlength="64" required>
          </div>
          <div>
            <label for="register-name">{{player}}</label>
            <input id="register-name" class="fld" name="name" autocomplete="username" maxlength="12" required>
          </div>
          <div>
            <label for="register-password">{{password}}</label>
            <input id="register-password" class="fld" type="password" autocomplete="new-password" name="password" minlength="6" maxlength="64" required>
          </div>
          <label class="consent"><input type="checkbox" name="agree" required> <span>{{consent}}</span></label>
          <label class="consent"><input type="checkbox" name="adult"> <span>{{adult}}</span></label>
          <button type="submit" class="button">{{create}}</button>
        </form>
      </div>

      <div id="pane-forgot" hidden>
        <form method="post" novalidate data-account="reset">
          <h1>{{newPass}}</h1>
          <p>{{proof}}</p>
          <div>
            <label for="forgot-name">{{player}}</label>
            <input id="forgot-name" class="fld" name="name" autocomplete="username" maxlength="12" required>
          </div>
          <div>
            <label for="forgot-code">{{code}}</label>
            <input id="forgot-code" class="fld" name="code" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX" maxlength="64" required>
          </div>
          <div>
            <label for="forgot-password">{{newPass}}</label>
            <input id="forgot-password" class="fld" type="password" autocomplete="new-password" name="password" minlength="6" maxlength="64" required>
          </div>
          <button type="submit" class="button">{{setNew}}</button>
          <p><a href="#login">{{toLogin}}</a></p>
        </form>
      </div>

      <div class="result"><p id="account-status" role="status"></p><button hidden type="button" id="account-signout">{{logout}}</button></div>
</div>
