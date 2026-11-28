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
    'Write a tale to honor a living person with the kind of praise, recognition, and legacy reflections usually reserved for people after they pass.',

  Reflections:
    'Write a tale inspired by a personal experience, life lesson, mistake, or turning point that may help others navigate similar situations.',

  DoomsDay:
    'Write a tale that explores how a policy, decision, trend, or system could fail if warning signs are ignored.',

  PoliticsGovernance:
    'Write a tale that explores political decisions, leadership choices, public policy, or alternative ways societies can be governed.',

  SportsGaming:
    'Write a tale that reimagines the rules, culture, strategy, or future of sports, esports, and competitive games.',

  ScienceTechnology:
    'Write a tale that explores emerging technologies, scientific theories, future inventions, or their impact on society.',

  Education:
    'Write a tale that explores new ways of learning, teaching, developing talent, or improving educational systems.',

  BusinessEconomy:
    'Write a tale that explores workplaces, markets, trade, entrepreneurship, or alternative economic systems.',

  ArtsEntertainment:
    'Write a tale that explores creative industries, media, popular culture, entertainment, or new ways art can be experienced and shared.',

  MedicineHealthcare:
    'Write a tale that explores healthcare, medical breakthroughs, patient experiences, public health, or the future of medicine.',

  LawOrder:
    'Write a tale that explores legal disputes, court rulings, justice systems, public safety, or alternative interpretations of the law.',

  SocietalNormsValues:
    'Write a tale that challenges social conventions, cultural expectations, traditions, or commonly accepted ways of thinking.',

  HistoryCulture:
    'Write a tale that reimagines historical events, connects missing pieces of the past, or explores unanswered historical mysteries.',

  EnvironmentClimate:
    'Write a tale that explores environmental challenges, climate solutions, conservation efforts, or the future of the planet.',

  ReligionSpirituality:
    'Write a tale that explores faith, spirituality, morality, purpose, or the role beliefs play in people\'s lives.',

  FamilyRelationships:
    'Write a tale that explores friendships, romance, family dynamics, personal boundaries, or the relationships that shape our lives.',

  Miscellaneous:
    'Write a tale that does not comfortably fit any category but explores an interesting idea, perspective, question, or possibility.',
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