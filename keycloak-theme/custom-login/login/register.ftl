<#import "template.ftl" as layout>
<@layout.registrationLayout displayInfo=true displayMessage=!messagesPerField.existsError('username','password','password-confirm') ; section>
  <#if section = "header">
  <#elseif section = "form">
    <div class="saas-shell">
      <div class="saas-left">
        <div class="saas-brand">Keycloak Demo</div>
        <h1 class="saas-title">새 계정 만들기</h1>
        <p class="saas-subtitle">몇 가지 정보를 입력하면 바로 시작할 수 있어요.</p>
        <ul class="saas-list">
          <li>가입 후 바로 로그인 가능</li>
          <li>이메일 인증 흐름 지원</li>
          <li>테스트 환경에 안전한 계정</li>
        </ul>
      </div>
      <div class="saas-right">
        <div class="saas-card">
          <form id="kc-register-form" class="kc-form-register" action="${url.registrationAction}" method="post">
            <#if !realm.registrationEmailAsUsername>
              <div class="pf-c-form__group">
                <label class="pf-c-form__label" for="username">
                  <span class="pf-c-form__label-text">${msg("username")}</span>
                </label>
                <input id="username" class="pf-c-form-control" name="username" value="${(register.formData.username!'')}" type="text" />
              </div>
            </#if>

            <div class="pf-c-form__group">
              <label class="pf-c-form__label" for="email">
                <span class="pf-c-form__label-text">${msg("email")}</span>
              </label>
              <input id="email" class="pf-c-form-control" name="email" value="${(register.formData.email!'')}" type="email" />
            </div>

            <div class="pf-c-form__group">
              <label class="pf-c-form__label" for="firstName">
                <span class="pf-c-form__label-text">${msg("firstName")}</span>
              </label>
              <input id="firstName" class="pf-c-form-control" name="firstName" value="${(register.formData.firstName!'')}" type="text" />
            </div>

            <div class="pf-c-form__group">
              <label class="pf-c-form__label" for="lastName">
                <span class="pf-c-form__label-text">${msg("lastName")}</span>
              </label>
              <input id="lastName" class="pf-c-form-control" name="lastName" value="${(register.formData.lastName!'')}" type="text" />
            </div>

            <div class="pf-c-form__group">
              <label class="pf-c-form__label" for="password">
                <span class="pf-c-form__label-text">${msg("password")}</span>
              </label>
              <input id="password" class="pf-c-form-control" name="password" type="password" />
            </div>

            <div class="pf-c-form__group">
              <label class="pf-c-form__label" for="password-confirm">
                <span class="pf-c-form__label-text">${msg("passwordConfirm")}</span>
              </label>
              <input id="password-confirm" class="pf-c-form-control" name="password-confirm" type="password" />
            </div>

            <div class="pf-c-form__group pf-c-form__group--label-align-right">
              <button class="pf-c-button pf-m-primary pf-m-block" type="submit">
                ${msg("doRegister")}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  <#elseif section = "info">
    <div class="saas-info">
      이미 계정이 있나요?
      <a class="kc-link" href="${url.loginUrl}">로그인으로 돌아가기</a>
    </div>
  </#if>
</@layout.registrationLayout>
