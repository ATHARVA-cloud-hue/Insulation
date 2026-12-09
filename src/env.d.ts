/// <reference types="astro/client" />

interface ImportMetaEnv {
  /**
   * Form submission endpoint, e.g. https://api.web3forms.com/submit
   * Public by design — it only accepts submissions, it reads nothing back.
   */
  readonly PUBLIC_FORM_ENDPOINT?: string;
  /**
   * Access key for the form provider. This is a public submission token, not a
   * secret credential, but it is still read from the environment so it never
   * lands in version control. See .env.example and GO-LIVE-CHECKLIST.md.
   */
  readonly PUBLIC_FORM_KEY?: string;
  /** Overrides the canonical origin at build time. */
  readonly SITE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
