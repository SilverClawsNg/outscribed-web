<script setup lang="ts">
import OutScribedBanner from '@/components/OutScribedBanner.vue';

</script>

<template>
  <div class="legal-document">
    <h1 class="page-title">Privacy Policy</h1>
    <p class="last-updated">Last Updated: October 2026</p>

    <h2>1. Information We Collect</h2>
    <p>We collect information to provide, secure, and improve the OutScribed experience:</p>
    <ul>
      <li><strong>Account Data:</strong> Email address, username, hashed credentials, and profile settings (including profile country preference).</li>
      <li><strong>Legal Audit Metadata:</strong> When you complete account actions or author attestations, we log the timestamp, IP address, and browser User-Agent to maintain an immutable record of legal consent.</li>
      <li><strong>User-Generated Content:</strong> Drafts, published Tales, Watchlist source links, Insights, and Comments you create.</li>
      <li><strong>Technical Data:</strong> Log data, device type, operating system, and session tokens.</li>
    </ul>

    <h2>2. How We Use Your Information</h2>
    <p>Your data is used strictly for operational purposes:</p>
    <ul>
      <li>To authenticate your session and process platform permissions.</li>
      <li>To maintain legal compliance and verify liability attestations.</li>
      <li>To deliver tailored editorial feeds based on story jurisdiction and category filters.</li>
      <li>To detect and prevent fraudulent activity, security breaches, or abuse.</li>
    </ul>

    <h2>3. Data Sharing &amp; Disclosure</h2>
    <p>
      OutScribed does not sell, rent, or trade your personal data to third parties or advertising networks. We only disclose information if required by law, subpoena, or valid legal process to protect the rights, property, and safety of OutScribed, its users, or the public.
    </p>

    <h2>4. Data Security &amp; Retention</h2>
    <p>
      We implement industry-standard cryptographic practices (such as salted password hashing, encrypted transit, and tokenized authorization) to protect your information. Your account data is retained for as long as your account remains active.
    </p>

    <h2>5. Your Rights</h2>
    <p>
      Depending on your jurisdiction, you have the right to access, update, or request the deletion of your personal account data. You may exercise these rights inside your profile settings or by contacting support.
    </p>
  </div>
   <OutScribedBanner placement="bottom"/>
</template>

<style scoped lang="less">
@import "@/assets/css/legals.less";
</style>