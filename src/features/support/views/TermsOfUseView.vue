<script setup lang="ts">
import OutScribedBanner from '@/components/OutScribedBanner.vue';

</script>

<template>
  <div class="legal-document">
    <h1 class="page-title">Terms of Use</h1>
    <p class="last-updated">Last Updated: October 2026</p>

    <h2>1. Agreement to Terms</h2>
    <p>
      By accessing or using OutScribed ("Platform"), you agree to be bound by these Terms of Use and our Privacy Policy. If you do not agree, you must discontinue use immediately. Creating an account, checking an attestation box, or submitting content constitutes explicit clickwrap agreement to these terms.
    </p>

    <h2>2. User Accounts &amp; Onboarding</h2>
    <p>
      To publish content ("Tales"), users must complete the Author Onboarding process. By checking the attestation box during onboarding, you explicitly represent that:
    </p>
    <ul>
      <li>You have read and agree to our Structural Guidelines and Liability Terms.</li>
      <li>Your submitted work does not violate third-party intellectual property or privacy rights.</li>
      <li>You understand that OutScribed logs audit records (Timestamp, IP Address, User Agent) confirming your acceptance of these terms.</li>
    </ul>

    <h2>3. Intellectual Property &amp; Content Licensing</h2>
    <p>
      <strong>Author Ownership:</strong> You retain full copyright ownership of the original text, stories, and commentary you author and submit to OutScribed.
    </p>
    <p>
      <strong>Platform License:</strong> By publishing content on OutScribed, you grant OutScribed a worldwide, non-exclusive, royalty-free, transferable license to host, store, display, reproduce, format, and distribute your content across our platform, syndication feeds, and promotional media.
    </p>

    <h2>4. Prohibited Conduct</h2>
    <p>Users agree not to publish content or engage in behavior that:</p>
    <ul>
      <li>Constitutes unlawful defamation, targeted harassment, or hate speech.</li>
      <li>Infringes upon any patent, trademark, trade secret, copyright, or publicity right.</li>
      <li>Attempts to circumvent authentication or exploit application security mechanisms.</li>
      <li>Distributes unsolicited commercial messages (spam) or malicious code.</li>
    </ul>

    <h2>5. Content Moderation &amp; Account Termination</h2>
    <p>
      OutScribed reserves the right, at its sole discretion, to review, flag, unpublish, or permanently remove any Tale, Insight, or Comment that violates our Structural Guidelines or these Terms. We reserve the right to suspend or terminate accounts that engage in repeated violations without prior notice.
    </p>

    <h2>6. Governing Law</h2>
    <p>
      These Terms shall be governed by and construed in accordance with applicable governing contract laws, without regard to conflict of law principles.
    </p>
  </div>
   <OutScribedBanner placement="bottom"/>
</template>

<style scoped lang="less">
@import "@/assets/css/legals.less";
</style>