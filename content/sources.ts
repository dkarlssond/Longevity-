/** Every study the knowledge bank, the exercise guides and the supplements page cite. Links go to the study page in Consensus. */

export interface Source {
  title: string;
  authors: string;
  year: number;
  journal: string;
  url: string;
}

const c = (id: string) => `https://consensus.app/papers/details/w:${id}/?utm_source=claude_desktop`;

export const SOURCES = {
  // Sömn
  zhu2019: {
    title:
      "Effects of sleep restriction on metabolism-related parameters in healthy adults: A comprehensive review and meta-analysis of randomized controlled trials",
    authors: "Zhu m.fl.",
    year: 2019,
    journal: "Sleep Medicine Reviews",
    url: c("25c35b5c-7a89-4399-9cd4-dd95de6297e8"),
  },
  alkhatib2016: {
    title: "The effects of partial sleep deprivation on energy balance: a systematic review and meta-analysis",
    authors: "Al Khatib m.fl.",
    year: 2016,
    journal: "European Journal of Clinical Nutrition",
    url: c("2c7401f9-0227-4f8f-83ad-6c406e517a90"),
  },
  brondel2010: {
    title: "Acute partial sleep deprivation increases food intake in healthy men",
    authors: "Brondel m.fl.",
    year: 2010,
    journal: "American Journal of Clinical Nutrition",
    url: c("6078ba60-c60f-4a14-90e8-85749d9f3e3e"),
  },
  fenton2020: {
    title:
      "The influence of sleep health on dietary intake: a systematic review and meta-analysis of intervention studies",
    authors: "Fenton m.fl.",
    year: 2020,
    journal: "Journal of Human Nutrition and Dietetics",
    url: c("875c9c96-c45d-4fe2-9e95-291afd274d01"),
  },
  itani2016: {
    title: "Short sleep duration and health outcomes: a systematic review, meta-analysis, and meta-regression",
    authors: "Itani m.fl.",
    year: 2016,
    journal: "Sleep Medicine",
    url: c("b7ffc4fc-77de-4174-b59c-951b739d20a9"),
  },
  yang2024: {
    title:
      "Associations of sleep with cardiometabolic risk factors and cardiovascular diseases: An umbrella review of observational and mendelian randomization studies",
    authors: "Yang m.fl.",
    year: 2024,
    journal: "Sleep Medicine Reviews",
    url: c("4f92ad49-7cb0-4cdd-ba81-ce9a8f5c2d97"),
  },

  // Koffein
  gardiner2023: {
    title: "The effect of caffeine on subsequent sleep: A systematic review and meta-analysis",
    authors: "Gardiner m.fl.",
    year: 2023,
    journal: "Sleep Medicine Reviews",
    url: c("2a6cabba-ba94-44dc-973d-4e57dc4792cb"),
  },
  drake2013: {
    title: "Caffeine Effects on Sleep Taken 0, 3, or 6 Hours before Going to Bed",
    authors: "Drake m.fl.",
    year: 2013,
    journal: "Journal of Clinical Sleep Medicine",
    url: c("8506b9a9-4f9c-45cb-a739-dbed67eab6f1"),
  },
  gardiner2024: {
    title: "Dose and timing effects of caffeine on subsequent sleep: a randomized clinical crossover trial",
    authors: "Gardiner m.fl.",
    year: 2024,
    journal: "SLEEP",
    url: c("996aa4d1-e391-45c0-8e03-b70719a22d97"),
  },

  // Godis, socker, ultraprocessat
  monteiro2025: {
    title: "Ultra-processed foods and human health: the main thesis and the evidence",
    authors: "Monteiro m.fl.",
    year: 2025,
    journal: "The Lancet",
    url: c("f50efa2f-8ca0-4c00-a4da-00ee1d8d2b72"),
  },
  lane2024: {
    title: "Ultra-processed food exposure and adverse health outcomes: umbrella review of epidemiological meta-analyses",
    authors: "Lane m.fl.",
    year: 2024,
    journal: "BMJ",
    url: c("787f9606-419c-4169-bab8-93b47ec61a68"),
  },
  huang2023: {
    title: "Dietary sugar consumption and health: umbrella review",
    authors: "Huang m.fl.",
    year: 2023,
    journal: "BMJ",
    url: c("cf7eb69d-8775-4bd1-a256-c84afa85f501"),
  },
  yan2022: {
    title:
      "Current WHO recommendation to reduce free sugar intake from all sources to below 10% of daily energy intake for supporting overall health is not well supported by available evidence",
    authors: "Yan m.fl.",
    year: 2022,
    journal: "American Journal of Clinical Nutrition",
    url: c("f9f74603-8d2b-48ff-83e2-4d6cdc40d491"),
  },

  // Vikt, diabetes, blodtryck, snarkning
  tuomilehto2001: {
    title:
      "Prevention of Type 2 Diabetes Mellitus by Changes in Lifestyle among Subjects with Impaired Glucose Tolerance",
    authors: "Tuomilehto m.fl.",
    year: 2001,
    journal: "New England Journal of Medicine",
    url: c("f7a1ab55-5a9d-4ec2-96e8-98ebbbc23dc9"),
  },
  lindstrom2025: {
    title: "Long-term efficacy of type 2 diabetes prevention: the Finnish Diabetes Prevention Study DPS",
    authors: "Lindström m.fl.",
    year: 2025,
    journal: "European Journal of Public Health",
    url: c("7af8c98c-e623-4f44-9b4b-1c1fff2588a3"),
  },
  knowler2025: {
    title:
      "Long-term effects and effect heterogeneity of lifestyle and metformin interventions on type 2 diabetes incidence over 21 years in the US Diabetes Prevention Program randomised clinical trial",
    authors: "Knowler m.fl.",
    year: 2025,
    journal: "The Lancet Diabetes & Endocrinology",
    url: c("3faa9afe-0612-433c-8e74-e914cb745cce"),
  },
  neter2003: {
    title: "Influence of Weight Reduction on Blood Pressure: A Meta-Analysis of Randomized Controlled Trials",
    authors: "Neter m.fl.",
    year: 2003,
    journal: "Hypertension",
    url: c("f743afbb-1350-47ef-bbec-2861e62b4e6e"),
  },
  malhotra2024: {
    title: "Weight reduction and the impact on apnea-hypopnea index: A systematic meta-analysis",
    authors: "Malhotra m.fl.",
    year: 2024,
    journal: "Sleep Medicine",
    url: c("1d4dca25-8c39-4e99-859e-eebabbe17ab9"),
  },
  abusalman2020: {
    title: "Obstructive Sleep Apnea, Hypertension, and Cardiovascular Risk: Epidemiology, Pathophysiology, and Management",
    authors: "Abu Salman m.fl.",
    year: 2020,
    journal: "Current Cardiology Reports",
    url: c("e44f6f7e-b9f9-4bc3-ae8e-d0e5a8823065"),
  },

  // Protein och fiber
  morton2017: {
    title:
      "A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults",
    authors: "Morton m.fl.",
    year: 2017,
    journal: "British Journal of Sports Medicine",
    url: c("24cecb53-e0db-48ad-a4a8-7ce1b2c1829d"),
  },
  tagawa2022: {
    title:
      "Synergistic Effect of Increased Total Protein Intake and Strength Training on Muscle Strength: A Dose-Response Meta-analysis of Randomized Controlled Trials",
    authors: "Tagawa m.fl.",
    year: 2022,
    journal: "Sports Medicine - Open",
    url: c("863ac01f-4d2e-47d0-b0f4-0d092d44ac74"),
  },
  reynolds2019: {
    title: "Carbohydrate quality and human health: a series of systematic reviews and meta-analyses",
    authors: "Reynolds m.fl.",
    year: 2019,
    journal: "The Lancet",
    url: c("5cb180bf-58e8-48a5-b640-9f9dea122629"),
  },
  aune2016: {
    title:
      "Whole grain consumption and risk of cardiovascular disease, cancer, and all cause and cause specific mortality: systematic review and dose-response meta-analysis of prospective studies",
    authors: "Aune m.fl.",
    year: 2016,
    journal: "BMJ",
    url: c("e387575e-4f7a-49cf-9c06-b1ce1703a57a"),
  },

  // Styrka och muskler
  momma2022: {
    title:
      "Muscle-strengthening activities are associated with lower risk and mortality in major non-communicable diseases: a systematic review and meta-analysis of cohort studies",
    authors: "Momma m.fl.",
    year: 2022,
    journal: "British Journal of Sports Medicine",
    url: c("2e744caf-a7d0-4e4b-bdee-5810724b3b51"),
  },
  zhang2026: {
    title:
      "Long-term resistance training with all-cause and cause-specific mortality: assessing dose-response and joint associations with aerobic physical activity",
    authors: "Zhang m.fl.",
    year: 2026,
    journal: "British Journal of Sports Medicine",
    url: c("12ffeb02-c13f-4f91-845f-f785943524ff"),
  },
  westerstahl2025: {
    title: "Rise and Fall of Physical Capacity in a General Population: A 47-Year Longitudinal Study",
    authors: "Westerståhl m.fl.",
    year: 2025,
    journal: "Journal of Cachexia, Sarcopenia and Muscle",
    url: c("a3a48ce1-8de5-4ded-bde0-bebf1e699e89"),
  },
  mitchell2012: {
    title:
      "Sarcopenia, Dynapenia, and the Impact of Advancing Age on Human Skeletal Muscle Size and Strength; a Quantitative Review",
    authors: "Mitchell m.fl.",
    year: 2012,
    journal: "Frontiers in Physiology",
    url: c("e863116b-d909-4da1-b576-98078c030c84"),
  },
  goodpaster2006: {
    title:
      "The Loss of Skeletal Muscle Strength, Mass, and Quality in Older Adults: The Health, Aging and Body Composition Study",
    authors: "Goodpaster m.fl.",
    year: 2006,
    journal: "The Journals of Gerontology Series A",
    url: c("4533c47c-4d49-458e-b97c-2f93fa2dde5a"),
  },
  lopezbueno2022: {
    title:
      "Thresholds of handgrip strength for all-cause, cancer, and cardiovascular mortality: A systematic review with dose-response meta-analysis",
    authors: "López-Bueno m.fl.",
    year: 2022,
    journal: "Ageing Research Reviews",
    url: c("12b18eb0-a7b0-4f58-b53a-24ff5a11bd72"),
  },
  halonen2024: {
    title:
      "Does Taking a Break Matter—Adaptations in Muscle Strength and Size Between Continuous and Periodic Resistance Training",
    authors: "Halonen m.fl.",
    year: 2024,
    journal: "Scandinavian Journal of Medicine and Science in Sports",
    url: c("a548ef4e-773e-467d-bd8c-1dad4329535c"),
  },
  blocquiaux2020: {
    title:
      "The effect of resistance training, detraining and retraining on muscle strength and power, myofibre size, satellite cells and myonuclei in older men",
    authors: "Blocquiaux m.fl.",
    year: 2020,
    journal: "Experimental Gerontology",
    url: c("bacfd3e7-f95f-4b27-8f0e-6bdda2954482"),
  },

  // Steg
  ding2025: {
    title: "Daily steps and health outcomes in adults: a systematic review and dose-response meta-analysis",
    authors: "Ding m.fl.",
    year: 2025,
    journal: "The Lancet Public Health",
    url: c("135f5b51-741a-4c3c-8460-e82f63b3c41e"),
  },
  paluch2022: {
    title: "Daily steps and all-cause mortality: a meta-analysis of 15 international cohorts",
    authors: "Paluch m.fl.",
    year: 2022,
    journal: "The Lancet Public Health",
    url: c("97b9a9c2-c576-43f1-996c-53e03f35a833"),
  },

  // Skelett
  rector2008: {
    title: "Participation in road cycling vs running is associated with lower bone mineral density in men",
    authors: "Rector m.fl.",
    year: 2008,
    journal: "Metabolism",
    url: c("21610855-5bed-44d1-a75f-cd5eb1baf0f1"),
  },
  olmedillas2012: {
    title: "Cycling and bone health: a systematic review",
    authors: "Olmedillas m.fl.",
    year: 2012,
    journal: "BMC Medicine",
    url: c("451dc7e7-a0f3-427c-ac48-9510c78777ed"),
  },
  harding2020: {
    title:
      "A Comparison of Bone-Targeted Exercise Strategies to Reduce Fracture Risk in Middle-Aged and Older Men with Osteopenia and Osteoporosis: LIFTMOR-M Semi-Randomized Controlled Trial",
    authors: "Harding m.fl.",
    year: 2020,
    journal: "Journal of Bone and Mineral Research",
    url: c("d42d7420-972b-4b05-ae80-e07bb4ea4b16"),
  },
  haque2023: {
    title: "The effects of high velocity resistance training on bone mineral density in older adults: A systematic review",
    authors: "Haque m.fl.",
    year: 2023,
    journal: "Bone",
    url: c("c4a10cf4-a7f3-497e-87a1-88c8c0193236"),
  },
  hilkens2023: {
    title: "Jumping Exercise Combined With Collagen Supplementation Preserves Bone Mineral Density in Elite Cyclists",
    authors: "Hilkens m.fl.",
    year: 2023,
    journal: "International Journal of Sport Nutrition and Exercise Metabolism",
    url: c("66368e06-703c-460f-87c7-121f4cb4c321"),
  },

  // Balans
  araujo2022: {
    title: "Successful 10-second one-legged stance performance predicts survival in middle-aged and older individuals",
    authors: "Araújo m.fl.",
    year: 2022,
    journal: "British Journal of Sports Medicine",
    url: c("0fc10d2f-8582-4c29-b4f9-8e8454bb3fb8"),
  },
  blodgett2022: {
    title:
      "One-Legged Balance Performance and Fall Risk in Mid and Later Life: Longitudinal Evidence From a British Birth Cohort",
    authors: "Blodgett m.fl.",
    year: 2022,
    journal: "American Journal of Preventive Medicine",
    url: c("f8022161-64e5-44ff-b553-72d0203ea753"),
  },
  colonemeric2024: {
    title: "Risk Assessment and Prevention of Falls in Older Community-Dwelling Adults: A Review",
    authors: "Colón-Emeric m.fl.",
    year: 2024,
    journal: "JAMA",
    url: c("eac5776a-70f9-45e0-acf8-8247c0361af6"),
  },

  // Rörlighet
  ingram2024: {
    title:
      "Optimising the Dose of Static Stretching to Improve Flexibility: A Systematic Review, Meta-analysis and Multivariate Meta-regression",
    authors: "Ingram m.fl.",
    year: 2024,
    journal: "Sports Medicine",
    url: c("f9144ec1-0a4b-460b-9693-62bb549d400c"),
  },
  alizadeh2023: {
    title: "Resistance Training Induces Improvements in Range of Motion: A Systematic Review and Meta-Analysis",
    authors: "Alizadeh m.fl.",
    year: 2023,
    journal: "Sports Medicine",
    url: c("d3aa3122-e0b9-4e9c-a767-41053ea82d82"),
  },

  // Foten
  rathleff2014: {
    title:
      "High-load strength training improves outcome in patients with plantar fasciitis: A randomized controlled trial with 12-month follow-up",
    authors: "Rathleff m.fl.",
    year: 2014,
    journal: "Scandinavian Journal of Medicine and Science in Sports",
    url: c("da8c725a-bf76-49df-aa41-f9fbd5cdb378"),
  },
  riel2019: {
    title:
      "Self-dosed and pre-determined progressive heavy-slow resistance training have similar effects in people with plantar fasciopathy: a randomised trial",
    authors: "Riel m.fl.",
    year: 2019,
    journal: "Journal of Physiotherapy",
    url: c("bfd284b8-d3e6-41a2-90aa-3ea75cddd0e2"),
  },

  // Lugn och ångest
  laborde2022: {
    title: "Effects of voluntary slow breathing on heart rate and heart rate variability: A systematic review and a meta-analysis",
    authors: "Laborde m.fl.",
    year: 2022,
    journal: "Neuroscience & Biobehavioral Reviews",
    url: c("dc8fbcf8-f31f-421f-b8c1-0096af759625"),
  },
  fincham2023: {
    title: "Effect of breathwork on stress and mental health: A meta-analysis of randomised-controlled trials",
    authors: "Fincham m.fl.",
    year: 2023,
    journal: "Scientific Reports",
    url: c("354f0621-f004-4723-91ea-a0294411c0c1"),
  },
  shao2024: {
    title: "The Effect of Slow-Paced Breathing on Cardiovascular and Emotion Functions: A Meta-Analysis and Systematic Review",
    authors: "Shao m.fl.",
    year: 2024,
    journal: "Mindfulness",
    url: c("f7a9c789-fb54-400d-b3c3-7b15961eaca4"),
  },
  andrews2018: {
    title:
      "Computer therapy for the anxiety and depression disorders is effective, acceptable and practical health care: An updated meta-analysis",
    authors: "Andrews m.fl.",
    year: 2018,
    journal: "Journal of Anxiety Disorders",
    url: c("33ee4f42-426d-4872-af98-5b8ae28ea302"),
  },
  pauley2021: {
    title:
      "Two decades of digital interventions for anxiety disorders: a systematic review and meta-analysis of treatment effectiveness",
    authors: "Pauley m.fl.",
    year: 2021,
    journal: "Psychological Medicine",
    url: c("cdbd8c12-03d6-434a-b232-59486ee4ad7e"),
  },

  // Socialt
  holtlunstad2010: {
    title: "Social Relationships and Mortality Risk: A Meta-analytic Review",
    authors: "Holt-Lunstad m.fl.",
    year: 2010,
    journal: "PLoS Medicine",
    url: c("3104a52d-43c7-433f-8623-7a82ccef22ba"),
  },
  wang2023: {
    title: "A systematic review and meta-analysis of 90 cohort studies of social isolation, loneliness and mortality",
    authors: "Wang m.fl.",
    year: 2023,
    journal: "Nature Human Behaviour",
    url: c("97d486ee-f6b6-4747-b7da-f9c2b5af5cc7"),
  },

  // Tillskott: B12
  gilsing2010: {
    title:
      "Serum concentrations of vitamin B12 and folate in British male omnivores, vegetarians and vegans: results from a cross-sectional analysis of the EPIC-Oxford cohort study",
    authors: "Gilsing m.fl.",
    year: 2010,
    journal: "European Journal of Clinical Nutrition",
    url: c("17c91757-3eb1-481d-91f9-0dc2ad4b605f"),
  },
  pawlak2013: {
    title:
      "How prevalent is vitamin B12 deficiency among vegetarians?",
    authors: "Pawlak m.fl.",
    year: 2013,
    journal: "Nutrition Reviews",
    url: c("edeb0215-ea4a-480d-86a5-da696fe6b92b"),
  },
  fernandes2024: {
    title:
      "Exploring Vitamin B12 Supplementation in the Vegan Population: A Scoping Review of the Evidence",
    authors: "Fernandes m.fl.",
    year: 2024,
    journal: "Nutrients",
    url: c("2c6d2aa6-5a37-476a-b1d0-cff2b900620e"),
  },
  neufingerl2021: {
    title:
      "Nutrient Intake and Status in Adults Consuming Plant-Based Diets Compared to Meat-Eaters: A Systematic Review",
    authors: "Neufingerl m.fl.",
    year: 2021,
    journal: "Nutrients",
    url: c("6c82e389-9ea6-4bd0-9657-bd1f62f661f1"),
  },

  // Tillskott: D-vitamin
  klingberg2015: {
    title:
      "Seasonal variations in serum 25-hydroxy vitamin D levels in a Swedish cohort",
    authors: "Klingberg m.fl.",
    year: 2015,
    journal: "Endocrine",
    url: c("f8346e0d-aabf-41c2-aefb-bf596e05108b"),
  },
  nalsen2020: {
    title:
      "Vitamin D status in children and adults in Sweden: dietary intake and 25-hydroxyvitamin D concentrations in children aged 10–12 years and adults aged 18–80 years",
    authors: "Nälsén m.fl.",
    year: 2020,
    journal: "Journal of Nutritional Science",
    url: c("8d02e383-7771-4877-921b-01574576dda9"),
  },
  zhang2019: {
    title:
      "Association between vitamin D supplementation and mortality: systematic review and meta-analysis",
    authors: "Zhang m.fl.",
    year: 2019,
    journal: "BMJ",
    url: c("2872b748-7c9c-458e-aedc-9b17605f3e25"),
  },
  bouillon2023: {
    title:
      "Health Effects of Vitamin D Supplementation: Lessons Learned From Randomized Controlled Trials and Mendelian Randomization Studies",
    authors: "Bouillon m.fl.",
    year: 2023,
    journal: "Journal of Bone and Mineral Research",
    url: c("32757a32-1d1f-4633-8e3a-bd049640e9f7"),
  },

  // Tillskott: Omega-3, 6 och 9
  khan2021: {
    title:
      "Effect of omega-3 fatty acids on cardiovascular outcomes: A systematic review and meta-analysis",
    authors: "Khan m.fl.",
    year: 2021,
    journal: "EClinicalMedicine",
    url: c("1ce7d90b-9ce0-4128-a2d4-79f1babd78c5"),
  },
  gencer2021: {
    title:
      "Effect of Long-Term Marine ɷ-3 Fatty Acids Supplementation on the Risk of Atrial Fibrillation in Randomized Controlled Trials of Cardiovascular Outcomes: A Systematic Review and Meta-Analysis",
    authors: "Gencer m.fl.",
    year: 2021,
    journal: "Circulation",
    url: c("a5829186-6158-44f9-871d-ca212cb0729b"),
  },
  abuknesha2026: {
    title:
      "Effects of omega-3 fatty acid treatment on risk for atrial fibrillation: an updated meta-analysis of 34 trials including 114,326 individuals",
    authors: "Abuknesha m.fl.",
    year: 2026,
    journal: "Circulation: Arrhythmia and Electrophysiology",
    url: c("df645adb-6dd7-4f20-916c-ad1164ffbf10"),
  },
  okeefe2024: {
    title:
      "Omega-3 and Risk of atrial fibrillation: Vagally-mediated double-edged sword",
    authors: "O'Keefe m.fl.",
    year: 2024,
    journal: "Progress in Cardiovascular Diseases",
    url: c("3aa98589-dcfd-4bfb-b883-c70d771b3f62"),
  },
  mazidi2021: {
    title:
      "Omega-6 fatty acids and the Risk of Cardiovascular Disease: Insights from a Systematic Review and Meta-Analysis of Randomized Controlled Trials and a Mendelian Randomization Study",
    authors: "Mazidi m.fl.",
    year: 2021,
    journal: "Archives of Medical Science",
    url: c("372d2ba9-542e-41e3-9d47-a1f903ac40e6"),
  },
  maki2018: {
    title:
      "ω-6 Polyunsaturated Fatty Acids and Cardiometabolic Health: Current Evidence, Controversies, and Research Gaps",
    authors: "Maki m.fl.",
    year: 2018,
    journal: "Advances in Nutrition",
    url: c("3a02b9d9-259b-450f-bb75-12c8e36548c7"),
  },

  // Tillskott: Kreatin
  wang2026: {
    title:
      "Resistance training combined with creatine supplementation: a three-level meta-analysis of multidimensional outcomes from strength enhancement to body composition remodeling",
    authors: "Wang m.fl.",
    year: 2026,
    journal: "Journal of the International Society of Sports Nutrition",
    url: c("5fe6ca8c-c89b-4227-bef6-f4fa624b1aaf"),
  },
  desai2024: {
    title:
      "The Effect of Creatine Supplementation on Resistance Training–Based Changes to Body Composition: A Systematic Review and Meta-analysis",
    authors: "Desai m.fl.",
    year: 2024,
    journal: "The Journal of Strength and Conditioning Research",
    url: c("e70b8da2-90e2-40c5-9661-c73a5c91e812"),
  },
  kaviani2020: {
    title:
      "Benefits of Creatine Supplementation for Vegetarians Compared to Omnivorous Athletes: A Systematic Review",
    authors: "Kaviani m.fl.",
    year: 2020,
    journal: "International Journal of Environmental Research and Public Health",
    url: c("319161c3-d4ce-4014-bd7d-08d87a370c95"),
  },
  pashayee2024: {
    title:
      "Creatine supplementation protocols with or without training interventions on body composition: a GRADE-assessed systematic review and dose-response meta-analysis",
    authors: "Pashayee-Khamene m.fl.",
    year: 2024,
    journal: "Journal of the International Society of Sports Nutrition",
    url: c("eb21d6e1-19e2-4267-9ae1-3c72d3e7b2f9"),
  },
  balestrino2019: {
    title:
      "Beyond sports: Efficacy and safety of creatine supplementation in pathological or paraphysiological conditions of brain and muscle",
    authors: "Balestrino m.fl.",
    year: 2019,
    journal: "Medicinal Research Reviews",
    url: c("cf6023d4-0434-48cd-9052-eca738acb43b"),
  },
  sandkuhler2023: {
    title:
      "The effects of creatine supplementation on cognitive performance—a randomised controlled study",
    authors: "Sandkühler m.fl.",
    year: 2023,
    journal: "BMC Medicine",
    url: c("d24192ec-4f25-4922-ad34-a8bb3be80b3f"),
  },

  // Tillskott: Jod och järn
  eveleigh2023: {
    title:
      "Systematic review and meta-analysis of iodine nutrition in modern vegan and vegetarian diets",
    authors: "Eveleigh m.fl.",
    year: 2023,
    journal: "British Journal of Nutrition",
    url: c("4cc3249c-c088-4b95-810d-fd1677aaf031"),
  },
  groufh2020: {
    title:
      "Vegans, Vegetarians and Pescatarians Are at Risk of Iodine Deficiency in Norway",
    authors: "Groufh-Jacobsen m.fl.",
    year: 2020,
    journal: "Nutrients",
    url: c("5a7e7c91-dbe8-4de8-813d-d9e2541fc906"),
  },
  croce2025: {
    title:
      "Modern challenges of iodine nutrition: vegan and vegetarian diets",
    authors: "Croce m.fl.",
    year: 2025,
    journal: "Frontiers in Endocrinology",
    url: c("7f6f7d21-f86c-482a-8ab7-5f67ee3939dc"),
  },
  haider2017: {
    title:
      "The effect of vegetarian diets on iron status in adults: A systematic review and meta-analysis",
    authors: "Haider m.fl.",
    year: 2017,
    journal: "Critical Reviews in Food Science and Nutrition",
    url: c("90bb9140-719d-4682-afdb-52b4ee550515"),
  },
  slywitch2021: {
    title:
      "Iron Deficiency in Vegetarian and Omnivorous Individuals: Analysis of 1340 Individuals",
    authors: "Slywitch m.fl.",
    year: 2021,
    journal: "Nutrients",
    url: c("9b048e73-4350-4b01-823b-e60b1cb4d344"),
  },
} satisfies Record<string, Source>;

export type SourceId = keyof typeof SOURCES;

/** "Zhu m.fl., 2019 · Sleep Medicine Reviews" */
export function sourceLabel(id: SourceId): string {
  const s: Source = SOURCES[id];
  return `${s.authors}, ${s.year} · ${s.journal}`;
}
