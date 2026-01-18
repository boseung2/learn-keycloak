<#import "template.ftl" as layout>
<@layout.registrationLayout displayInfo=true displayMessage=!messagesPerField.existsError('username','password') ; section>
  <#if section = "header">
  <#elseif section = "form">
    <div class="saas-shell">
      <div class="saas-left">
        <div class="saas-brand">Keycloak Demo</div>
        <h1 class="saas-title">환영합니다</h1>
        <p class="saas-subtitle">계정으로 로그인하고 테스트 앱을 시작하세요.</p>
        <ul class="saas-list">
          <li>SSO 기반 보안 로그인</li>
          <li>토큰 발급 및 사용자 정보 확인</li>
          <li>React/Next.js 샘플 연동</li>
        </ul>
      </div>
      <div class="saas-right">
        <div class="saas-card">
          <form id="kc-form-login" class="kc-form-login" onsubmit="login.disabled = true; return true;" action="${url.loginAction}" method="post">
            <div class="pf-c-form__group">
              <label class="pf-c-form__label" for="username">
                <span class="pf-c-form__label-text">${msg("username")}</span>
              </label>
              <input
                tabindex="1"
                id="username"
                class="pf-c-form-control"
                name="username"
                value="${(login.username!'')}"
                type="text"
                autocomplete="username"
                aria-invalid="${messagesPerField.existsError('username','password')?string('true','false')}"
              />
            </div>

            <div class="pf-c-form__group">
              <label class="pf-c-form__label" for="password">
                <span class="pf-c-form__label-text">${msg("password")}</span>
              </label>
              <input
                tabindex="2"
                id="password"
                class="pf-c-form-control"
                name="password"
                type="password"
                autocomplete="current-password"
                aria-invalid="${messagesPerField.existsError('username','password')?string('true','false')}"
              />
            </div>

            <div class="pf-c-form__group pf-c-form__group--label-align-right">
              <button
                tabindex="3"
                class="pf-c-button pf-m-primary pf-m-block"
                name="login"
                id="kc-login"
                type="submit"
              >
                ${msg("doLogIn")}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  <#elseif section = "info">
    <div class="saas-info">
      ${msg("noAccount")}
      <a class="kc-link" href="${url.registrationUrl}">${msg("doRegister")}</a>
    </div>
  </#if>
</@layout.registrationLayout>
