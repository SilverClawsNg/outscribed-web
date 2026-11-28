import type { ContentType, ActivityType, Category, AccountStatus, ContactType, Country, TaleStatus, 
SortType, GeneralSortType, ReactionType, CommentStatus, LimitedContentType, FlagType,
TagSortType
 } from '@/utils/enumHelper'
  
  export const ReactionTypeDescriptions: Record<ReactionType, string> = {
  Upvote: 'Upvote',
  Downvote: 'Downvote',
  TransformedPerspective: 'Transformed my perspective',
  ExposesReality: 'Exposes crucial realities',
  SparksDebate: 'Sparks necessary debate',
  MissedCriticalContext: 'Missed critical context',
  LacksRealWorldRelevance: 'Lacks real-world relevance',
  None: 'None'
} as const;

  export const SortTypeDescriptions: Record<SortType, string> = {
  MostRecent: 'Newest',
  LeastRecent: 'Oldest',
  MostViewed: 'By Views',
  MostCommented: 'By Comments/Replies',
  MostFlagged: 'By Flags',
  MostUpvoted: 'By Votes',
  MostFavorited: 'By Saves',
  MostShared: 'By Shares'
} as const;

export const TagSortTypeDescriptions: Record<TagSortType, string> = {
  MostRecent: 'Newest',
  LeastRecent: 'Oldest',
  MostPopular: 'Most Popular',
  Alphabeutical: 'Alphabeutical Order'
} as const;
  
  export const GeneralSortTypeDescriptions: Record<GeneralSortType, string> = {
  MostRecent: 'Newest',
  LeastRecent: 'Oldest'
} as const;

export const TaleStatusClass: Record<TaleStatus, string> = {
  Created: 'info',
  LaunchedByCreator: 'info',
  HiddenByModeration: 'warning',
  HiddenByAdmin: 'warning',
   CertifiedByAdmin: 'info',
    ArchivedByAdmin: 'danger',
  LaunchedToArchivedByCreator: 'danger',
   CertifiedToArchivedByCreator: 'danger'
} as const;

export const CommentStatusClass: Record<CommentStatus, string> = {
  Active: 'info',
  HiddenByModeration: 'warning',
  HiddenByAdmin: 'warning',
   CertifiedByAdmin: 'info',
    ArchivedByAdmin: 'danger',
  ActiveToArchivedByCreator: 'danger',
   CertifiedToArchivedByCreator: 'danger'
} as const;

  export const CommentStatusDescriptions: Record<CommentStatus, string> = {
  Active: 'Active',
  HiddenByModeration: 'Hidden',
  HiddenByAdmin: 'Suspended',
  CertifiedByAdmin: 'Certified',
  ArchivedByAdmin: 'Admin-Archived',
  ActiveToArchivedByCreator: 'Self-Archived',
  CertifiedToArchivedByCreator: 'Self-Archived'
} as const;

  export const TaleStatusDescriptions: Record<TaleStatus, string> = {
  Created: 'Created',
  LaunchedByCreator: 'Published',
  HiddenByModeration: 'Hidden',
  HiddenByAdmin: 'Suspended',
  CertifiedByAdmin: 'Certified',
  ArchivedByAdmin: 'Admin-Archived',
  LaunchedToArchivedByCreator: 'Self-Archived',
  CertifiedToArchivedByCreator: 'Self-Archived'
} as const;

  export const ContactTypeDescriptions: Record<ContactType, string> = {
  Email: 'Email',
  Facebook: 'Facebook',
  Twitter: 'Twitter',
  LinkedIn: 'LinkedIn',
  CopyLink: 'Copy Link',
  Instagram: 'Instagram',
  TikTok: 'TikTok',
  WhatsApp: 'Whatsapp',
  Website: 'Website',
  Telephone: 'Phone Number'
} as const;

  export const AccountStatusDescriptions: Record<AccountStatus, string> = {
  Active: 'Active',
  HiddenByModeration: 'Hidden',
  SuspendedByAdmin: 'Suspended',
  BannedByAdmin: 'Banned',
  SelfArchived: 'Self Archived'
} as const;

export const AccountStatusClass: Record<AccountStatus, string> = {
  Active: 'info',
  HiddenByModeration: 'warning',
  SuspendedByAdmin: 'warning',
  BannedByAdmin: 'danger',
  SelfArchived: 'warning',
} as const;

  export const CategoryDescriptions: Record<Category, string> = {
  Tributuary: 'Tributuary',
  Reflections: 'Reflections',
  DoomsDay: 'Dooms Day',
  PoliticsGovernance: 'Politics & Government',
  SportsGaming: 'Sports & Gaming',
  ScienceTechnology: 'Science & Technology',
  Education: 'Education',
  BusinessEconomy : 'Business & Economy',
  ArtsEntertainment : 'Arts & Entertainment',
  MedicineHealthcare: 'Medicine & Healthcare',
  LawOrder: 'Law & Order',
  SocietalNormsValues: 'Societal Norms & Values',
  HistoryCulture: 'History & Culture',
  EnvironmentClimate : 'Environment & Climate',
  ReligionSpirituality: 'Religion & Spirituality',
  FamilyRelationships: 'Family & Relationships',
  Miscellaneous : 'Miscellaneous'
} as const;


  export const CategoryClasses: Record<Category, string> = {
  Tributuary: 'tributuary',
  Reflections: 'reflections',
  DoomsDay: 'dooms-day',
  PoliticsGovernance: 'politics-government',
  SportsGaming: 'sports-gaming',
  ScienceTechnology: 'science-technology',
  Education: 'education',
  BusinessEconomy : 'business-economy',
  ArtsEntertainment : 'arts-entertainment',
  MedicineHealthcare: 'medicine-healthcare',
  LawOrder: 'law-order',
  SocietalNormsValues: 'societal-norms-values',
  HistoryCulture: 'history-culture',
  EnvironmentClimate : 'environment-climate',
  ReligionSpirituality: 'religion-spirituality',
  FamilyRelationships: 'family-relationships',
  Miscellaneous : 'miscellaneous'
} as const;

// Ensure the relative path below matches where THIS file lives relative to src/assets/images/categories/
export function resolveCategoryBackground(category: string): string {
  return new URL(`../assets/images/categories/${category}.jpg`, import.meta.url).href
}

export const CategorySummaries: Record<Category, string> = {
  Tributuary:
    'Write a honoring narrative or commentary celebrating a living person’s character, achievements, and impact while they can still read and share it.',

  Reflections:
    'Share a genuine life lesson, personal mistake, or hard-earned wisdom packaged as a narrative or advice to guide others through similar real-world choices.',

  DoomsDay:
    'Construct a cautionary story or scenario analyzing systemic failures, crises, or worst-case breakdowns to highlight how to build more resilient real-world systems.',

  PoliticsGovernance:
    'Analyze or fictionalize political structures, policy decisions, and leadership dynamics to demonstrate practical ways to reform public systems and exercise civic power.',

  SportsGaming:
    'Explore competitive sports, esports, or gaming culture by proposing alternate rulebooks, fairer governance models, or new ethical standards for competition.',

  ScienceTechnology:
    'Publish speculative or grounded commentary on AI, space exploration, and breakthrough technologies, focusing on practical societal impact and ethical safeguards.',

  Education:
    'Propose alternative learning models, modern teaching techniques, or novel institutional rules to fix outdated schooling methods and skill development.',

  BusinessEconomy:
    'Examine workplace culture, market mechanics, or corporate models by detailing practical strategies for fairer trade, sustainable labor, and economic innovation.',

  ArtsEntertainment:
    'Deconstruct media, pop culture, film, or music distribution, exploring how creative industries can operate, monetize, or evolve in changing cultural landscapes.',

  MedicineHealthcare:
    'Evaluate healthcare systems, clinical ethics, or medical breakthroughs through narratives that explore better patient care, hospital management, and wellness access.',

  LawOrder:
    'Draft legal satire or narrative commentary dissecting statutes, court proceedings, and law enforcement to expose legal loopholes and advocate for legal clarity.',

  SocietalNormsValues:
    'Challenge contemporary social customs, cultural expectations, or behavioral habits through scenarios that examine how everyday community standards evolve.',

  HistoryCulture:
    'Write alternate-history scenarios or historical re-evaluations to explore how pivotal past events reshape present-day laws, cultures, and national identities.',

  EnvironmentClimate:
    'Detail actionable solutions, conservation models, or speculative climate scenarios focused on environmental recovery, energy transition, and ecological policy.',

  ReligionSpirituality:
    'Examine faith traditions, moral frameworks, and communal spiritual practices, focusing on how beliefs shape ethics, purpose, and social cohesion.',

  FamilyRelationships:
    'Deconstruct dynamics between partners, parents, children, or chosen families, offering realistic insights on communication, boundary-setting, and conflict resolution.',

  Miscellaneous:
    'Submit unconventional, cross-disciplinary, or highly experimental pieces that do not fit standard categories but offer sharp, provocative legal or social commentary.',
} as const;

export const ContentTypeDescriptions: Record<ContentType, string> = {
  Account: 'Account',
  Tale: 'Tales',
  Comment: 'Comments',
  Authoring : 'Authoring',
  Role : 'Roles',
  Engagement: 'Engagements'
} as const;


export const LimitedContentTypeDescriptions: Record<LimitedContentType, string> = {
  Tale: 'Tales'
 
} as const;

export const FlagTypeDescriptions: Record<FlagType, string> = {
  Other: 'Other',
  Misinformation: 'Deliberate Misinformation',
  GraphicContent: 'Contains Graphic Content',
  AdvocatesViolence: 'Advocates or Incites Violence',
  HateSpeech : 'Promotes Racism, Sexism, etc.',
  SexualExploitation : 'Promotes Sexual Exploitation',
  ChildAbuse: 'Promotes Abuse of Children'
} as const;

export const ActivityTypeDescriptions: Record<ActivityType, string> = {
 // Account
   CreatedAccount_Account : 'Created Account',
   LoggedIn_Account : 'Logged In',
   LoggedOut_Account : 'Logged Out',
   ChangedPassword_Account : 'Changed password',
   ResetPassword_Account : 'Reset Password',
   UpdatedProfile_Account : 'Updated Profile',
   UpdatedProfilePhoto_Account : 'Updated Profile Photo',
   AddedContact_Account : 'Added Contact',
   UpdatedContact_Account : 'Updated Contact',
   AccountBanned_Account : 'Account Banned',
   AccountReinstated_Account : 'Account Reinstated',
   AccountSuspended_Account : 'Account Suspended',
   AccountModerated_Account : 'Account Community Suspended',
   ModerationApplied_Account : 'Modeartion Applied',
   AccountMilestoned_Account : 'Milestone Reached',
   AccountSelfArchived_Account: 'Account Self Archived',
   AccountSelfUnarchived_Account: 'Account Self Unarchived',
  AccountSuspensionAppealed_Account: 'Account Suspension Appealed',

  // Role
   RoleAssigned_Role : 'Role Assigned',
   RoleReassigned_Role : 'Role Reassigned',
   RoleDeactivated_Role : 'Role Deactivated',
   RoleActivated_Role : 'Role Activated',

  // Writer
   WriterOnboarded_Authoring : 'Writing Onboarded',
   WritingPrivilegeSuspended_Authoring : 'Writing Privilege Suspended',
   WritingPrivilegeReinstated_Authoring : 'Writing Privilege Reinstated',

  // Tale
   TaleCreated_Tale : 'Tale Created',
   TaleLaunched_Tale : 'Tale Published',
   TaleLaunched : 'Tale Published',
   TaleUpdated_Tale : 'Tale Updated',
   TaleSelfDeleted_Tale : 'Tale Deleted',
   TaleSelfArchived_Tale : 'Tale Self Archived',
   TaleSelfUnarchived_Tale : 'Tale Self Unarchived',
   TaleSummaryUpdated_Tale : 'Tale Sumamry Updated',
   TaleDetailUpdated_Tale : 'Tale Details Updated',
   TaleCountryUpdated_Tale : 'Tale Country Updated',
   TaleRealityCheckUpdated_Tale : 'Tale Watchlist Updated',
   TalePhotoUpdated_Tale : 'Tale Photo Updated',
   TaleSuspended_Tale : 'Tale Admin Suspended',
   TaleModerated_Tale : 'Tale Community Suspended',
   TaleHasEngagement_Tale : 'Tale Engaged',
   TaleArchived_Tale : 'Tale Admin Archived',
   TaleAddendumUpdated_Tale : 'Tale Addendum Updated',
   TaleTagged_Tale : 'Tale Tagged',
   TaleUntagged_Tale : 'Tale Untagged',
   TaleCertified_Tale : 'Tale Certified',
   TaleMilestoned_Tale : 'Tale Milestoned',

  // Comment
   Commented_Comment : 'Commented',
   Replied_Comment : 'Replied',
   CommentSelfDeleted_Comment : 'Comment Deleted',
   CommentSelfArchived_Comment : 'Comment Self Archived',
   CommentSuspended_Comment : 'Comment Admin Suspended',
   CommentModerated_Comment : 'Comment Community Suspended',
   CommentArchived_Comment : 'Comment Admin Archived',
   CommentCertified_Comment : 'Comment Certified',
   CommentAddendumUpdated_Comment : 'Comment Addendum Updated',
   CommentUpdated_Comment : 'Comment Updated',
   CommentMilestoned_Comment : 'Comment Milestoned',
   CommentHasEngagement_Comment: 'Comment Engaged',

  // Engagement
   ContentSavedToFavorites_Engagement : 'Content Saved To Favorites',
   ContentFlagged_Engagement : 'Content Flagged',
   ContentShared_Engagement : 'Content Shared',
   ContentUpvoted_Engagement : 'Content Upvoted',
   ContentDownvoted_Engagement : 'Content Downvoted',

} as const;

// Mapping from code → description
export const CountryDescriptions: Record<Country, string> = {
  ZZ: 'Global',
  AF: 'Afghanistan',
  AL: 'Albania',
  DZ: 'Algeria',
  AD: 'Andorra',
  AO: 'Angola',
  AG: 'Antigua & Barbuda',
  AR: 'Argentina',
  AM: 'Armenia',
  AU: 'Australia',
  AT: 'Austria',
  AZ: 'Azerbaijan',
  BS: 'Bahamas',
  BH: 'Bahrain',
  BD: 'Bangladesh',
  BB: 'Barbados',
  BY: 'Belarus',
  BE: 'Belgium',
  BZ: 'Belize',
  BJ: 'Benin',
  BT: 'Bhutan',
  BO: 'Bolivia',
  BA: 'Bosnia & Herzegovina',
  BW: 'Botswana',
  BR: 'Brazil',
  BN: 'Brunei',
  BG: 'Bulgaria',
  BF: 'Burkina Faso',
  BI: 'Burundi',
  CV: 'Cabo Verde',
  KH: 'Cambodia',
  CM: 'Cameroon',
  CA: 'Canada',
  CF: 'Central African Republic',
  TD: 'Chad',
  CL: 'Chile',
  CN: 'China',
  CO: 'Colombia',
  KM: 'Comoros',
  CD: 'Congo (Democratic Republic)',
  CG: 'Congo (Republic)',
  CR: 'Costa Rica',
  HR: 'Croatia',
  CU: 'Cuba',
  CY: 'Cyprus',
  CZ: 'Czech Republic',
  DK: 'Denmark',
  DJ: 'Djibouti',
  DM: 'Dominica',
  DO: 'Dominican Republic',
  EC: 'Ecuador',
  EG: 'Egypt',
  SV: 'El Salvador',
  GQ: 'Equatorial Guinea',
  ER: 'Eritrea',
  EE: 'Estonia',
  SZ: 'Eswatini',
  ET: 'Ethiopia',
  FJ: 'Fiji',
  FI: 'Finland',
  FR: 'France',
  GA: 'Gabon',
  GM: 'Gambia',
  GE: 'Georgia',
  DE: 'Germany',
  GH: 'Ghana',
  GR: 'Greece',
  GD: 'Grenada',
  GT: 'Guatemala',
  GN: 'Guinea',
  GW: 'Guinea-Bissau',
  GY: 'Guyana',
  HT: 'Haiti',
  HN: 'Honduras',
  HU: 'Hungary',
  IS: 'Iceland',
  IN: 'India',
  ID: 'Indonesia',
  IR: 'Iran',
  IQ: 'Iraq',
  IE: 'Ireland',
  IL: 'Israel',
  IT: 'Italy',
  CI: 'Ivory Coast',
  JM: 'Jamaica',
  JP: 'Japan',
  JO: 'Jordan',
  KZ: 'Kazakhstan',
  KE: 'Kenya',
  KI: 'Kiribati',
  KP: 'Korea (North)',
  KR: 'Korea (South)',
  XK: 'Kosovo',
  KW: 'Kuwait',
  KG: 'Kyrgyzstan',
  LA: 'Laos',
  LV: 'Latvia',
  LB: 'Lebanon',
  LS: 'Lesotho',
  LR: 'Liberia',
  LY: 'Libya',
  LI: 'Liechtenstein',
  LT: 'Lithuania',
  LU: 'Luxembourg',
  MG: 'Madagascar',
  MW: 'Malawi',
  MY: 'Malaysia',
  MV: 'Maldives',
  ML: 'Mali',
  MT: 'Malta',
  MH: 'Marshall Islands',
  MR: 'Mauritania',
  MU: 'Mauritius',
  MX: 'Mexico',
  FM: 'Micronesia',
  MD: 'Moldova',
  MC: 'Monaco',
  MN: 'Mongolia',
  ME: 'Montenegro',
  MA: 'Morocco',
  MZ: 'Mozambique',
  MM: 'Myanmar',
  NA: 'Namibia',
  NR: 'Nauru',
  NP: 'Nepal',
  NL: 'Netherlands',
  NZ: 'New Zealand',
  NI: 'Nicaragua',
  NE: 'Niger',
  NG: 'Nigeria',
  MK: 'North Macedonia',
  NO: 'Norway',
  OM: 'Oman',
  PK: 'Pakistan',
  PW: 'Palau',
  PS: 'Palestine',
  PA: 'Panama',
  PG: 'Papua New Guinea',
  PY: 'Paraguay',
  PE: 'Peru',
  PH: 'Philippines',
  PL: 'Poland',
  PT: 'Portugal',
  QA: 'Qatar',
  RO: 'Romania',
  RU: 'Russia',
  RW: 'Rwanda',
  KN: 'Saint Kitts & Nevis',
  LC: 'Saint Lucia',
  VC: 'Saint Vincent & the Grenadines',
  WS: 'Samoa',
  SM: 'San Marino',
  ST: 'Sao Tome & Principe',
  SA: 'Saudi Arabia',
  SN: 'Senegal',
  RS: 'Serbia',
  SC: 'Seychelles',
  SL: 'Sierra Leone',
  SG: 'Singapore',
  SK: 'Slovakia',
  SI: 'Slovenia',
  SB: 'Solomon Islands',
  SO: 'Somalia',
  ZA: 'South Africa',
  SS: 'South Sudan',
  ES: 'Spain',
  LK: 'Sri Lanka',
  SD: 'Sudan',
  SR: 'Suriname',
  SE: 'Sweden',
  CH: 'Switzerland',
  SY: 'Syria',
  TW: 'Taiwan',
  TJ: 'Tajikistan',
  TZ: 'Tanzania',
  TH: 'Thailand',
  TL: 'Timor-Leste',
  TG: 'Togo',
  TO: 'Tonga',
  TT: 'Trinidad & Tobago',
  TN: 'Tunisia',
  TR: 'Turkey',
  TM: 'Turkmenistan',
  TV: 'Tuvalu',
  UG: 'Uganda',
  UA: 'Ukraine',
  AE: 'United Arab Emirates',
  GB: 'United Kingdom',
  US: 'United States of America',
  UY: 'Uruguay',
  UZ: 'Uzbekistan',
  VU: 'Vanuatu',
  VA: 'Vatican City',
  VE: 'Venezuela',
  VN: 'Vietnam',
  YE: 'Yemen',
  ZM: 'Zambia',
  ZW: 'Zimbabwe'
} as const

export function CountryFlags(code: Country): string {
  // Handle special cases like 'ZZ' or missing codes gracefully
  if (!code || code === 'ZZ' || code.length !== 2) {
    return '🌐'; // Fallback globe icon for global/unknown
  }

  const upperCode = code.toUpperCase();
  
  // Offset between ASCII uppercase letters and Unicode Regional Indicator Symbols
  const OFFSET = 127397; 

  try {
    return [...upperCode]
      .map(char => String.fromCodePoint(char.charCodeAt(0) + OFFSET))
      .join('');
  } catch {
    return '🏳️';
  }
}