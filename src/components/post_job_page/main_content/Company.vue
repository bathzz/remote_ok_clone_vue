<template>
  <div class="form-card">
    <h2 class="txt-header">COMPANY</h2>
    <div>
      <!-- Company twitter -->
      <div class="txt-label">COMPANY TWITTER</div>
      <input type="text" placeholder="username" class="input" />
      <p class="txt-hint padding-top-5">
        Twitter username without @. Not required, but used to tag your company
        when we tweet out your job post.
      </p>
    </div>
    <!-- //Company twitter -->

    <!-- Company Email -->
    <div class="margin-top-20">
      <div class="txt-label">
        COMPANY EMAIL* (STAYS PRIVATE, FOR INVOICE + EDIT LINK)
      </div>
      <input type="email" placeholder="" class="input" />
      <p class="txt-hint padding-top-5">
        Make sure this email is accessible by you! We use this to send the
        invoice and edit link. We can not and do not manually resend it! If you
        use your company domain (same as company name), we will show a [
        Verified ] tag on your job post.
      </p>
    </div>
    <!-- //Company Email -->

    <!-- Invoice Email -->
    <div class="margin-top-20">
      <div class="txt-label">INVOICE EMAIL (STAYS PRIVATE)</div>
      <input type="email" placeholder="" class="input" />
      <p class="txt-hint padding-top-5">
        We send a copy of the invoice and edit link to here too. You can write
        your finance department or accountant expenses email here so they get a
        copy of the invoice for your bookkeeping.
      </p>
    </div>
    <!-- //Invoice Email -->

    <!-- Invoice Address -->
    <div class="margin-top-20">
      <div class="txt-label">INVOICE ADDRESS*</div>
      <div class="input-area input-area-invoice">
        <textarea
          class="text-area"
          placeholder="e.g. your company's full name and full invoice address, including building, street, city and country; also things like your VAT number, this is shown on the invoice."
        ></textarea>
      </div>
      <p class="txt-hint padding-top-5">
        Specify your company address here and we'll put it on your invoice for
        your bookkeeping. Be sure to [ Save changes ] in bottom right after
        editing your invoice address. Then it'll be instantly updated on the
        invoice.
      </p>
    </div>
    <!-- //Invoice Address -->

    <!-- Invoice Notes -->
    <div class="margin-top-20">
      <div class="txt-label">INVOICE NOTES / PO NUMBER</div>
      <input type="text" placeholder="e.g. PO number 1234" class="input" />
      <p class="txt-hint padding-top-5">
        Not required. Add notes here that you'd like to see on the
        invoice/receipt such as a Purchase Order number or any other internal
        notes you need for reference. You can add or edit this later.
      </p>
    </div>
    <!-- //Invoice Notes -->

    <!-- Pay later -->
    <div class="margin-top-20">
      <div class="txt-label">PAY LATER</div>
      <div class="check-box">
        <input type="checkbox" />
        <p>I'd like to pay later</p>
      </div>
      <p class="txt-hint padding-top-5">
        Need to get approval for this payment? Or send the invoice to your
        finance department first? No problem, we'll save your job post and send
        you (and your finance department below) a payment link. Once it's paid
        we immediately publish it!
      </p>
    </div>
    <!-- //Pay later -->
  </div>
</template>
