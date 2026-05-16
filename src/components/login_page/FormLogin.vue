<template>
    <div class="form-login">
      <h2>
        Find a remote job on <br />the <span>#1 remote work platform</span>
      </h2>
      <form action="#">
        <input type="text" placeholder="Username or email" />
        <button type="submit" class="email-btn">Continue with email</button>
        <div class="divider">
          <span></span>
          <p>Or</p>
          <span></span>
        </div>
        <button type="button" class="google-btn">
          <img
            src="@/assets/images/logo_google.png"
            alt="icon google"
            style="width: 40px"
          />
          <span>Continue with Google</span>
        </button>
      </form>
      <div class="not-member">
        <p>Not a member yet?</p>
        <a href="#">Sign Up</a>
      </div>

      <div class="term-of-service">
        <p>By logging in you agree to our</p>
        <a href="#">terms of service</a>
      </div>
    </div>
</template>

<style src="@/assets/css/login.css" scoped></style>