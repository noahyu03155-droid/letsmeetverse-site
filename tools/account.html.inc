<div class="panel">
      <div class="tabs" role="tablist" aria-label="{{account}}">
        <button type="button" role="tab" id="tab-login" aria-selected="true" aria-controls="pane-login" tabindex="0">{{login}}</button>
        <button type="button" role="tab" id="tab-invite" aria-selected="false" aria-controls="pane-invite" tabindex="-1">{{code}}</button>
      </div>

      <div id="pane-login" role="tabpanel" aria-labelledby="tab-login">
        <form method="post" novalidate data-account="login">
          <h1>{{welcome}}</h1>
          <div>
            <label for="login-user">{{email}}</label>
            <input id="login-user" class="fld" type="email" autocomplete="email" name="username" required="required">
          </div>
          <div>
            <div class="password-row">
              <label for="login-password">{{password}}</label>
              <a href="mailto:noahyu0315@gmail.com">{{forgot}}</a>
            </div>
            <input id="login-password" class="fld" type="password" autocomplete="current-password" name="password" required="required">
          </div>
          <button type="submit" class="button">{{login}}</button>
          <p><a href="{{base}}#preregister">{{join}}</a></p>
        </form>
      </div>

      <div id="pane-invite" hidden role="tabpanel" aria-labelledby="tab-invite">
        <form method="post" novalidate data-account="invite">
          <h1>{{got}}</h1>
          <p>{{instructions}}</p>
          <div>
            <label for="register-code">{{code}}</label>
            <input id="register-code" class="fld" type="text" name="code" required="required" maxlength="64">
          </div>
          <div>
            <label for="register-email">{{email}}</label>
            <input id="register-email" class="fld" type="email" autocomplete="email" name="email" required="required" maxlength="160">
          </div>
          <label class="consent"><input type="checkbox" required="required"> <span>{{rules}}</span></label>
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