export interface SiteCopy {
  lang: string;
  locale: string;
  meta: {
    defaultTitle: string;
    defaultDescription: string;
    skipToContent: string;
  };
  identity: {
    canonicalPositioning: string;
    eyebrow: string;
    headline: string;
    methodLine: string;
    footerTagline: string;
    personJobTitle: string;
    personDescription: string;
    personKeywords: readonly string[];
  };
  nav: {
    home: string;
    projects: string;
    about: string;
    contact: string;
    brandHomeAria: string;
    mainNavAria: string;
    mobileNavAria: string;
    openMenuAria: string;
    closeMenuAria: string;
    cvAria: string;
  };
  footer: {
    contactNavAria: string;
    emailLabel: string;
    githubLabel: string;
    linkedinLabel: string;
    cvLabel: string;
    newTabSrOnly: string;
  };
  home: {
    primaryCta: string;
    secondaryCta: string;
    projectsEyebrow: string;
    projectsHeading: string;
    projectsIntro: string;
    projectsViewAll: string;
    engineeringEyebrow: string;
    engineeringHeading: string;
    engineeringDescription: string;
    engineeringPillars: ReadonlyArray<{
      icon: `ctp:${string}`;
      title: string;
      description: string;
    }>;
  };
  projects: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    heading: string;
    intro: string;
    listAria: string;
    otherProjectsHeading: string;
    creditScoringTitle: string;
    creditScoringSummary: string;
    viewRepoLabel: string;
    readCaseStudyLabel: string;
    backToProjectsLabel: string;
  };
  about: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    heading: string;
    summaryHeading: string;
    summaryBody: string;
    experienceHeading: string;
    experienceTimelineAria: string;
    educationAndLanguagesHeading: string;
    educationHeading: string;
    degree: string;
    university: string;
    graduationPeriod: string;
    languagesHeading: string;
    languages: ReadonlyArray<{
      name: string;
      level: string;
    }>;
    skillsHeading: string;
    skillAreas: ReadonlyArray<{
      icon: `ctp:${string}`;
      title: string;
      summary: string;
    }>;
    locationHeading: string;
    exploreProjectsCta: string;
    downloadCvCta: string;
  };
  contact: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    heading: string;
    intro: string;
    emailLabel: string;
    emailNoJsFallback: string;
    emailCtaLabel: string;
    emailSubject: string;
    copyEmailLabel: string;
    copiedFeedback: string;
    copyErrorFeedback: string;
    contextHeading: string;
    contextLabels: {
      availability: string;
      profile: string;
      location: string;
      languages: string;
      modality: string;
      responseTime: string;
    };
    defaultAvailability: string;
    profileValue: string;
    defaultLocation: string;
    languagesValue: string;
  };
  notFound: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    heading: string;
    body: string;
    homeCta: string;
    projectsCta: string;
  };
}
