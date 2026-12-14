/* Specovetco PYQ answers. To add more, copy a block: ["part of the question", `answer`] */
(function () {
const A = [
["Essential Amino Acid Index", `
<p><b>Definition:</b> EAAI (Oser, 1951) is the geometric mean of the ratios of each essential amino acid (EAA) in a test protein to the same amino acid in a reference protein, usually whole egg protein.</p>
<p><b>Formula:</b> EAAI = ⁿ√[(100a/a<sub>e</sub>) × (100b/b<sub>e</sub>) × … × (100j/j<sub>e</sub>)], where a to j are EAA in the test protein, a<sub>e</sub> to j<sub>e</sub> those in egg protein and n is the number of EAA. Each ratio is capped at 100.</p>
<p><b>Significance</b></p>
<ul><li>Considers all EAA, unlike chemical score, which uses only the most limiting one.</li>
<li>Quick and cheap; needs no animal trial.</li>
<li>Predicts biological value: BV = 1.09 EAAI − 11.7.</li>
<li>Helps to compare and combine feed proteins in poultry and swine rations.</li></ul>
<p><b>Limitations:</b> ignores digestibility, availability (e.g. heat-damaged lysine) and amino acid imbalance. It has little value in ruminants, where rumen microbes change the dietary protein.</p>`],

["energy requirements for the maintenance", `
<p><b>Maintenance</b> is the state of zero energy balance: no net gain or loss of body energy and no production.</p>
<p><b>1. Fasting metabolism (calorimetry)</b></p>
<ul><li>Heat produced by a fasted, resting animal in a thermoneutral, post-absorptive state is measured by direct or indirect calorimetry.</li>
<li>Basal metabolism ≈ 70 W<sup>0.75</sup> kcal/day (Kleiber).</li>
<li>Add fasting urinary energy and an activity allowance, then correct for the efficiency of ME use (k<sub>m</sub>): ME<sub>m</sub> = NE<sub>m</sub> / k<sub>m</sub>.</li></ul>
<p><b>2. Feeding trial:</b> adults are fed known amounts of energy for a long period; the intake that keeps body weight constant is the requirement. Simple, but weight can stay constant while body composition changes.</p>
<p><b>3. Regression method:</b> energy intake is regressed on weight gain or milk yield; intake at zero production is the maintenance need.</p>
<p><b>4. Balance methods:</b> energy retention is found by carbon–nitrogen balance or respiration calorimetry at several intakes; intake at zero retention gives ME<sub>m</sub>.</p>
<p><b>5. Comparative slaughter:</b> body energy of an initial group is compared with that of fed groups; intake at zero retention is calculated.</p>
<p><b>Factors to allow for:</b> body size, species, breed, physiological state, activity, environmental temperature and health.</p>
<p><b>Conclusion:</b> calorimetry is the most precise; feeding trials are closest to farm conditions.</p>`],

["Classify the minerals required", `
<p><b>Classification</b></p>
<ul><li><b>Major (macro):</b> Ca, P, Mg, Na, K, Cl, S.</li>
<li><b>Trace (micro):</b> Fe, Cu, Zn, Mn, I, Co, Se, Mo, Cr, F and others.</li></ul>
<p><b>Functions of calcium</b></p>
<ul><li>Bone and teeth formation: about 99% of body Ca is in the skeleton.</li>
<li>Blood coagulation (factor IV).</li>
<li>Muscle contraction and normal heart rhythm.</li>
<li>Nerve impulse transmission and neurotransmitter release.</li>
<li>Activation of enzymes and hormone secretion; second messenger.</li>
<li>Cell membrane permeability and cell adhesion.</li>
<li>Milk and egg shell formation.</li></ul>
<p><b>Deficiency:</b> rickets, osteomalacia, milk fever and thin-shelled eggs. Ca is regulated by PTH, calcitonin and vitamin D<sub>3</sub>; a Ca:P ratio of about 1–2:1 suits most non-laying animals.</p>`],

["development of feed industry", `
<p><b>Development</b></p>
<ul><li>Traditionally, animals were fed crop residues, grazing and home-mixed oil cakes and brans.</li>
<li>Organised compound feed manufacture began in the 1960s.</li>
<li>Operation Flood (from 1970) led dairy cooperatives to set up cattle feed plants.</li>
<li>Rapid growth of commercial poultry, and later aquaculture, made these major feed users; integrators now run their own mills.</li>
<li>BIS specifications (e.g. IS 2052 for cattle feed) guide quality.</li></ul>
<p><b>Constraints:</b> shortage and price swings of maize and soybean meal, mycotoxins, adulteration and low use of compound feed in dairy.</p>
<p><b>CLFMA of India</b> (Compound Livestock Feed Manufacturers Association, 1967)</p>
<ul><li>Represents the feed and livestock industry before government.</li>
<li>Holds symposia, seminars and training.</li>
<li>Works on standards and quality with BIS and regulators.</li>
<li>Publishes industry information and promotes research and farmer awareness.</li></ul>`],

["AIV method of silage", `
<p><b>AIV method:</b> developed by A. I. Virtanen of Finland (Nobel Prize, 1945). Mineral acids are added to green fodder to lower pH quickly.</p>
<ul><li>A dilute mixture of hydrochloric and sulphuric acids (about 2 N) is used.</li>
<li>Chop the fodder, fill the silo in layers, sprinkle acid evenly on each layer, compact and seal airtight.</li>
<li>pH falls to below 4, which stops plant respiration, proteolysis and clostridial growth.</li></ul>
<p><b>Merits:</b> low nutrient loss, good carotene retention, suits protein-rich legumes low in sugar.</p>
<p><b>Demerits:</b> corrosive, costly, and the silage is very acidic; add chalk or limestone while feeding.</p>`],

["effects of ionophores", `
<p><b>Ionophores</b> (monensin, lasalocid, salinomycin) are polyether antibiotics that carry ions across cell membranes. They upset the ion balance mainly of Gram-positive bacteria and protozoa, favouring Gram-negative bacteria.</p>
<p><b>Effects on rumen metabolism</b></p>
<ul><li><b>VFA:</b> more propionate; less acetate and butyrate, so better energy efficiency and more glucose precursor.</li>
<li><b>Methane:</b> reduced, as less hydrogen is available to methanogens.</li>
<li><b>Protein:</b> less peptide breakdown and deamination, lower ammonia, more bypass protein.</li>
<li><b>Lactate:</b> producers such as <i>Streptococcus bovis</i> are suppressed, reducing acidosis.</li>
<li><b>Bloat:</b> less gas and slime formation.</li></ul>
<p><b>Practical results:</b> better feed conversion, slightly lower intake in feedlots, less ketosis and coccidiosis; milk fat may fall.</p>
<p><b>Cautions:</b> toxic to horses; overdose harms cattle; banned as growth promoters in the EU since 2006.</p>`],

["General functions of minerals", `
<ul><li><b>Structural:</b> Ca, P, Mg in bones and teeth; S in proteins.</li>
<li><b>Osmotic and acid–base balance:</b> Na, K, Cl.</li>
<li><b>Nerve and muscle excitability:</b> Ca, Mg, Na, K.</li>
<li><b>Enzyme cofactors:</b> Zn, Mn, Cu, Mg, Se.</li>
<li><b>Hormones and vitamins:</b> I in thyroxine, Co in vitamin B<sub>12</sub>.</li>
<li><b>Oxygen transport:</b> Fe in haemoglobin, helped by Cu.</li></ul>`],

["What is bulk", `
<p><b>Bulk</b> is the volume a feed occupies per unit weight. Bulky feeds have low density and high fibre, e.g. straws, hays and green fodder.</p>
<p><b>Importance in ruminants</b></p>
<ul><li>Fills the rumen and gives satiety.</li>
<li>Stimulates rumen motility and rumination.</li>
<li>Increases saliva, which buffers rumen pH.</li>
<li>Maintains the acetate level needed for milk fat.</li>
<li>Prevents acidosis, displaced abomasum and fat depression.</li></ul>
<p><b>Excess bulk</b> limits dry matter and energy intake and lowers digestibility, especially in high yielders and young stock. Balance it with concentrates; chopping or pelleting reduces bulk.</p>`],

["microbial digestion of carbohydrates in ruminants", `
<p>Rumen bacteria, protozoa and fungi ferment carbohydrates anaerobically.</p>
<p><b>1. Hydrolysis to sugars:</b> cellulose → cellobiose → glucose; hemicellulose → xylose and other sugars; starch → maltose → glucose; pectin → uronic acids.</p>
<p><b>2. Sugars → pyruvate</b> inside microbial cells.</p>
<p><b>3. Pyruvate → volatile fatty acids</b></p>
<ul><li>Acetate (60–70%): milk fat synthesis.</li>
<li>Propionate (15–20%): main glucose precursor.</li>
<li>Butyrate (10–15%): converted to β-hydroxybutyrate in the rumen wall.</li></ul>
<p><b>Gases:</b> CO<sub>2</sub> and methane, removed by eructation; methane wastes about 6–10% of gross energy.</p>
<p><b>Microbes:</b> <i>Fibrobacter</i> and <i>Ruminococcus</i> (fibre), <i>Streptococcus bovis</i> and <i>Ruminobacter</i> (starch).</p>
<p><b>Factors:</b> forage:concentrate ratio, pH (fibre digestion falls below about 6.2), lignin, particle size and nitrogen and sulphur supply. VFA supply most of the ruminant’s energy (about 70%).</p>`],

["feeding broiler chicks for meat", `
<ul><li><b>Phases:</b> pre-starter (0–7 days), starter (8–21 days), finisher (22 days to market).</li>
<li><b>Approximate levels:</b> CP 23%, 22% and 20%; ME about 3000, 3100 and 3200 kcal/kg. Protein falls and energy rises with age.</li>
<li><b>Calorie:protein ratio</b> widens from about 130 to 160.</li>
<li><b>Amino acids:</b> balance lysine, methionine and threonine.</li>
<li><b>Minerals:</b> Ca about 1%, available P about 0.45%; add trace mineral and vitamin premix.</li>
<li><b>Ingredients:</b> maize, soybean meal, oil, DCP, limestone, salt.</li>
<li><b>Additives:</b> enzymes, probiotics, coccidiostat, toxin binder.</li>
<li><b>Form:</b> crumbles for chicks, pellets later; feed ad libitum.</li>
<li><b>Water:</b> clean and cool, at all times, about twice the feed intake.</li>
<li><b>Management:</b> early feeding after hatch, enough feeder space, mould-free feed, withdrawal of drugs before slaughter.</li></ul>
<p><b>Target:</b> about 2 kg or more in 35–42 days with FCR near 1.6–1.8.</p>`],

["sheep for good quality wool", `
<p>Wool is almost pure protein (keratin), rich in cystine, so continuous protein and energy supply is essential.</p>
<ul><li><b>Energy:</b> wool growth and fibre diameter rise with intake; starvation causes a weak point (“tender wool”).</li>
<li><b>Protein:</b> bypass protein supplies more sulphur amino acids.</li>
<li><b>Sulphur:</b> keep N:S near 10:1, especially with urea.</li>
<li><b>Copper:</b> deficiency gives “steely wool” without crimp or colour.</li>
<li><b>Zinc:</b> deficiency causes wool shedding and brittle fibre.</li>
<li><b>Also:</b> cobalt, selenium, iodine and vitamin A.</li></ul>
<p><b>Practical schedule:</b> good grazing with legumes and tree leaves; 200–300 g concentrate in lean seasons, late pregnancy and lactation; mineral mixture and water daily; deworm regularly. Avoid sudden diet changes.</p>`],

["economic ration for swine", `
<ul><li><b>Meet the stage requirement:</b> creep (about 20% CP), grower (18%), finisher (14–16%).</li>
<li><b>Energy:</b> about 3200 kcal ME/kg from cereals or their by-products.</li>
<li><b>Amino acids:</b> lysine is first limiting; also methionine, threonine and tryptophan.</li>
<li><b>Fibre:</b> keep low, about 5–6% in growers.</li>
<li><b>Cheap local feeds:</b> rice polish, wheat bran, broken rice, cassava, brewery and kitchen waste (boiled).</li>
<li><b>Anti-nutrients:</b> limit or treat raw soybean, cottonseed (gossypol) and mouldy grain.</li>
<li><b>Supplements:</b> minerals, salt, vitamins; injectable iron for piglets.</li>
<li><b>Palatability and form:</b> grind properly; wet mash or pellets cut wastage.</li>
<li><b>Cost:</b> use least-cost formulation and restrict finishers to limit back fat.</li></ul>`],

["limiting nutrients and strategic feeding", `
<p><b>Limiting nutrients:</b> energy (most important in early lactation), protein especially undegradable protein, methionine and lysine, Ca, P, Mg and water.</p>
<p><b>Problem:</b> milk peaks at 4–8 weeks but dry matter intake peaks at 10–14 weeks, causing negative energy balance, weight loss and ketosis.</p>
<p><b>Strategies</b></p>
<ul><li><b>Transition:</b> raise concentrate gradually (challenge feeding) from 2–3 weeks before calving; use anionic salts to prevent milk fever.</li>
<li><b>Early lactation:</b> energy-dense diet; bypass fat and bypass protein.</li>
<li><b>Fibre:</b> good forage; NDF about 28–32%, concentrate not above about 60%.</li>
<li><b>Buffers:</b> sodium bicarbonate against acidosis.</li>
<li><b>Delivery:</b> total mixed ration, frequent feeding.</li>
<li><b>Mid and late lactation:</b> feed to yield and restore body condition.</li>
<li><b>Dry period:</b> avoid over-fattening.</li></ul>`],

["voluntary feed intake in poultry", `
<ul><li><b>Dietary energy:</b> birds eat mainly to meet energy need; high energy lowers intake.</li>
<li><b>Temperature:</b> heat reduces intake, cold raises it.</li>
<li><b>Amino acids and minerals:</b> imbalance depresses intake; layers have a specific Ca appetite.</li>
<li><b>Bird:</b> age, body weight, breed, growth and egg production.</li>
<li><b>Feed form:</b> pellets and crumbles raise intake over mash.</li>
<li><b>Palatability:</b> colour, texture, mycotoxins, rancidity.</li>
<li><b>Water:</b> restriction cuts intake quickly.</li>
<li><b>Management:</b> light hours, feeder space, stocking density, disease and stress.</li></ul>`],

["amino acid imbalance in swine", `
<p>Imbalance is a wrong proportion of amino acids, usually adding excess of others to a diet low in one limiting amino acid.</p>
<ul><li>Reduced feed intake.</li>
<li>Poor growth and feed conversion.</li>
<li>Extra amino acids are deaminated, raising urea and nitrogen excretion.</li>
<li>More carcass fat and less lean.</li></ul>
<p><b>Correction:</b> formulate on ideal protein relative to lysine and add synthetic amino acids.</p>`],

["drought situations", `
<ul><li><b>Prioritise:</b> pregnant, lactating, young and breeding stock; cull unproductive animals.</li>
<li><b>Use unconventional feeds:</b> tree leaves, sugarcane tops, bagasse, crop wastes, cactus.</li>
<li><b>Improve straw:</b> 4% urea treatment.</li>
<li><b>Supplement:</b> urea molasses mineral blocks, complete feed blocks, vitamin A.</li>
<li><b>Feed banks:</b> store hay, silage and densified straw beforehand.</li>
<li><b>Water:</b> priority supply.</li>
<li><b>Safety:</b> watch for nitrate and HCN in stunted crops; introduce new feeds slowly.</li></ul>`],

["blood in regulating body temperature", `
<p>Blood is the main heat carrier; water in it has a high specific heat and conductivity.</p>
<ul><li>Carries heat from liver and muscles to the whole body and to the skin and lungs.</li>
<li><b>In heat:</b> skin vessels dilate, losing heat by radiation, conduction and convection; blood supplies sweat glands.</li>
<li><b>In cold:</b> skin vessels constrict and blood stays in the core.</li>
<li><b>Countercurrent exchange:</b> conserves heat in limbs and cools testes (pampiniform plexus).</li>
<li><b>Carotid rete:</b> keeps the brain cool in ruminants.</li></ul>
<p><b>Control:</b> the hypothalamus senses blood temperature and adjusts vessel tone, sweating, panting and shivering.</p>`],

["three major stages of blood coagulation", `
<p><b>Before these:</b> vessel spasm and a platelet plug (adhesion through von Willebrand factor; ADP and thromboxane A<sub>2</sub> cause aggregation).</p>
<p><b>Stage 1: prothrombin activator (Xa + Va + Ca<sup>2+</sup> + phospholipid)</b></p>
<ul><li>Extrinsic: tissue factor + VII activates X.</li>
<li>Intrinsic: XII → XI → IX, which with VIII activates X.</li></ul>
<p><b>Stage 2:</b> prothrombin → thrombin.</p>
<p><b>Stage 3:</b> thrombin splits fibrinogen into fibrin; factor XIII cross-links it into a stable clot.</p>
<p><b>Platelets</b> form the plug, provide the phospholipid surface and retract the clot. <b>Fibrinogen</b> forms the fibrin mesh and links platelets. Vitamin K is needed for factors II, VII, IX and X. Plasmin later dissolves the clot.</p>`],

["chemoreceptors in regulating heartbeat", `
<p><b>Receptors:</b> peripheral (carotid and aortic bodies) sense low PO<sub>2</sub>, high PCO<sub>2</sub> and low pH; central (medulla) sense mainly CO<sub>2</sub> through H<sup>+</sup>.</p>
<p><b>Pathway:</b> impulses travel by the glossopharyngeal and vagus nerves to the medulla.</p>
<ul><li><b>Primary reflex:</b> with fixed ventilation, hypoxia causes bradycardia and vasoconstriction, raising blood pressure.</li>
<li><b>In a breathing animal:</b> ventilation increases; lung stretch and low PCO<sub>2</sub> override this, giving tachycardia and higher cardiac output.</li>
<li><b>Sympathetic drive and adrenaline</b> raise rate and contractility.</li>
<li>Blood is redistributed to brain and heart.</li></ul>
<p><b>Significance:</b> maintains oxygen delivery at high altitude, in anaemia and in respiratory disease. Severe hypoxia depresses the heart.</p>`],

["constituents of blood and write", `
<p><b>Plasma (about 55–70%):</b> water about 90%, proteins (albumin, globulin, fibrinogen), glucose, lipids, urea, electrolytes, hormones and gases.</p>
<ul><li>Albumin: osmotic pressure and transport.</li>
<li>Globulins: immunity and transport.</li>
<li>Fibrinogen: clotting.</li></ul>
<p><b>Cells (about 30–45%)</b></p>
<ul><li><b>RBC:</b> haemoglobin carries O<sub>2</sub> and CO<sub>2</sub>.</li>
<li><b>Neutrophils</b> (heterophils in birds): phagocytosis. <b>Eosinophils:</b> parasites, allergy. <b>Basophils:</b> histamine, heparin.</li>
<li><b>Lymphocytes:</b> antibodies and cell-mediated immunity. <b>Monocytes:</b> become macrophages.</li>
<li><b>Platelets:</b> haemostasis.</li></ul>
<p><b>Overall:</b> transport, defence, clotting, pH, water and temperature balance.</p>`],

["high metabolic rate require", `
<p>Metabolic rate per kg is higher in small animals and endotherms (metabolism ∝ W<sup>0.75</sup>). They need more O<sub>2</sub> and nutrients and produce more wastes, so diffusion and simple organs are not enough.</p>
<p><b>Circulation</b></p>
<ul><li>Four-chambered heart and double circulation keep oxygenated blood separate.</li>
<li>High pressure, heart rate and cardiac output.</li>
<li>Dense capillaries and high haemoglobin.</li></ul>
<p><b>Excretion</b></p>
<ul><li>More urea, uric acid, acids and heat must be removed quickly.</li>
<li>Many nephrons, high renal blood flow and filtration rate.</li>
<li>Loop of Henle and countercurrent system concentrate urine and save water.</li>
<li>Fine control of pH and electrolytes by hormones.</li></ul>`],

["primarily as uric acid", `
<ul><li><b>Water saving:</b> uric acid is poorly soluble and passed as a white paste with very little water; urea needs much water.</li>
<li><b>Egg life:</b> the embryo is in a closed egg; insoluble uric acid can be stored in the allantois without toxicity or osmotic harm.</li>
<li><b>Flight:</b> no bladder or heavy water load.</li>
<li><b>Enzymes:</b> birds lack carbamoyl phosphate synthetase I, so the urea cycle is incomplete.</li></ul>
<p><b>Formation:</b> mainly in the liver (also kidney) from glutamine, glycine and aspartate through the purine pathway; secreted by renal tubules. It costs more energy than urea. Excess causes gout.</p>`],

["Nervous control of respiration", `
<ul><li><b>Medulla:</b> dorsal respiratory group (inspiration, basic rhythm) and ventral group (forced expiration and inspiration).</li>
<li><b>Pons:</b> pneumotaxic centre limits inspiration and raises rate; apneustic centre prolongs inspiration.</li>
<li><b>Cerebral cortex:</b> voluntary control, vocalisation.</li>
<li><b>Hering–Breuer reflex:</b> lung stretch receptors stop inspiration through the vagus.</li>
<li><b>Other inputs:</b> chemoreceptors, irritant receptors, J-receptors, proprioceptors, pain and temperature.</li>
<li><b>Output:</b> phrenic nerve to diaphragm and intercostal nerves to intercostal muscles.</li></ul>`],

["cerebrospinal fluid", `
<p><b>Circulation:</b> formed mainly by choroid plexuses → lateral ventricles → interventricular foramina → third ventricle → cerebral aqueduct → fourth ventricle → subarachnoid space and central canal → absorbed by arachnoid villi into venous sinuses.</p>
<p><b>Functions:</b> cushions and buoys the brain, maintains a constant chemical environment, supplies some nutrients, removes wastes, adjusts intracranial volume and helps central chemoreception. Blocked flow causes hydrocephalus.</p>`],

["Reno-renal reflex", `
<p><b>Definition:</b> a neural reflex in which changes in one kidney alter the function of the other.</p>
<p><b>Path:</b> renal mechanoreceptors and chemoreceptors (pelvic pressure, ions) → afferent renal nerves → spinal cord and brain → efferent sympathetic nerves to the other kidney.</p>
<ul><li><b>Inhibitory reflex (normal):</b> higher pressure in one kidney lowers sympathetic activity to the other, increasing its urine and sodium output.</li>
<li><b>Role:</b> balances the two kidneys and keeps sodium and water balance.</li>
<li><b>In disease:</b> excitatory reflexes can reduce function and raise blood pressure.</li></ul>`],

["maternal nutrition and uterine environment", `
<p><b>Prenatal growth</b> depends more on the mother and uterus than on fetal genes.</p>
<ul><li>Placental size and blood flow limit nutrient and O<sub>2</sub> supply.</li>
<li>Early undernutrition affects placenta and organ formation; late undernutrition (when most fetal growth occurs) lowers birth weight.</li>
<li>Litter size causes crowding; young or small dams give smaller young.</li>
<li>Heat stress reduces uterine blood flow.</li>
<li>Deficiency of iodine, selenium or vitamin A harms the fetus.</li>
<li>Fetal programming: muscle fibre number is fixed before birth.</li></ul>
<p><b>Postnatal growth</b> depends on the animal’s genotype, milk and feed, hormones, health and climate. It follows a sigmoid curve, and compensatory growth can make up mild early setbacks but not severe prenatal stunting.</p>`],

["pre- and post-natal growth in animals", `
<p><b>Prenatal:</b> species and breed, maternal size and age, parity, nutrition of dam, litter size, placenta, temperature, disease, fetal hormones (insulin, IGF-II, thyroxine).</p>
<p><b>Postnatal:</b> genotype, birth weight, milk supply, plane of nutrition, sex (males faster), castration, hormones (GH, IGF-I, thyroid, insulin, androgens; excess glucocorticoids retard), health, parasites, climate, housing and management.</p>`],

["adrenal gland hormones", `
<p><b>Cortex</b></p>
<ul><li><b>Aldosterone:</b> retains Na and water, excretes K; maintains blood volume. Essential for life.</li>
<li><b>Cortisol:</b> gluconeogenesis, mobilises protein and fat, resists stress, anti-inflammatory, permissive to catecholamines.</li>
<li><b>Sex steroids:</b> minor role.</li></ul>
<p><b>Medulla:</b> adrenaline and noradrenaline give the “fight or flight” response: faster heart, higher blood pressure and glucose, bronchodilation, blood to muscles.</p>
<p><b>Survival:</b> removal of the cortex causes Na loss, hyperkalaemia, hypotension, hypoglycaemia and death unless replaced. Stress response follows the CRH → ACTH → cortisol axis (Selye: alarm, resistance, exhaustion).</p>`],

["Define ethology", `
<p><b>Ethology</b> is the scientific study of animal behaviour under natural conditions (Lorenz, Tinbergen, von Frisch).</p>
<ul><li><b>Ingestive:</b> grazing, suckling, drinking, rumination.</li>
<li><b>Eliminative:</b> urination and defaecation patterns.</li>
<li><b>Sexual:</b> flehmen, mounting, standing heat.</li>
<li><b>Maternal:</b> licking, recognition, nursing.</li>
<li><b>Social and allelomimetic:</b> dominance, herding, doing things together.</li>
<li><b>Agonistic:</b> fighting, threat, escape.</li>
<li><b>Investigative:</b> sniffing, exploring.</li>
<li><b>Shelter and comfort seeking, resting and grooming.</b></li>
<li><b>Abnormal (vices):</b> tongue rolling, pica, tail biting, feather pecking, crib biting.</li></ul>
<p><b>Basis:</b> instinct, imprinting and learning. <b>Use:</b> heat detection, housing, handling, welfare and early disease detection.</p>`],

["classification of hormonal receptors", `
<p><b>Cell membrane receptors</b> (peptides, catecholamines)</p>
<ul><li><b>G protein-coupled:</b> act through cAMP (glucagon, ACTH) or IP<sub>3</sub>/DAG and Ca<sup>2+</sup> (oxytocin).</li>
<li><b>Enzyme-linked:</b> tyrosine kinase (insulin, IGF) or guanylyl cyclase (ANP).</li>
<li><b>Cytokine type (JAK–STAT):</b> growth hormone, prolactin.</li>
<li><b>Ion channel:</b> nicotinic acetylcholine (neurotransmitter).</li></ul>
<p><b>Intracellular receptors</b> (lipid-soluble)</p>
<ul><li>Cytoplasmic: glucocorticoids, mineralocorticoids.</li>
<li>Nuclear: thyroid hormone; vitamin D and sex steroids act mainly here.</li></ul>
<p><b>Functions:</b> recognise the specific hormone, pass and amplify the signal, alter enzyme activity or gene expression, and regulate sensitivity by up- or down-regulation.</p>`],

["extenders and preservation methods", `
<p><b>Extenders</b> supply energy (fructose, glucose), buffer pH (citrate, Tris), protect against cold shock (egg yolk, milk), prevent ice damage (glycerol) and control bacteria (antibiotics), while increasing volume.</p>
<ul><li><b>Liquid, ambient:</b> e.g. IVT, Caprogen; short life, boar semen is held at 15–18°C.</li>
<li><b>Chilled, 4–5°C:</b> egg yolk citrate or milk; fertility good for about 2–3 days.</li>
<li><b>Frozen, −196°C:</b> Tris–egg yolk–glycerol; stored for years, but roughly half the sperm lose motility on freeze–thaw.</li></ul>
<p><b>Damage that lowers fertility:</b> cold shock, ice crystals, osmotic stress, membrane and acrosome injury, oxidative stress and premature capacitation.</p>
<p><b>Keys:</b> gradual cooling, equilibration for about 4 hours, correct freezing rate, thawing at 37°C for 30 seconds and enough live sperm per dose.</p>`],

["spermatogenesis, libido", `
<p>The testes must stay about 4–6°C below body temperature. Heat and humidity (high THI) upset this.</p>
<ul><li><b>Spermatogenesis:</b> spermatocytes and spermatids are damaged; effects appear in 2–3 weeks and last up to about 8 weeks.</li>
<li><b>Semen:</b> lower volume, concentration and motility; more abnormal sperm, DNA and oxidative damage; poorer freezability.</li>
<li><b>Libido:</b> lower testosterone, higher cortisol, longer reaction time.</li></ul>
<p><b>Buffalo bulls</b> suffer more because of dark skin and few sweat glands.</p>
<p><b>Control:</b> shade, sprinklers or wallowing, fans, collection in cool hours, green fodder, antioxidants, Zn and Se.</p>`],

["semen quality in vivo and in vitro", `
<p><b>In vivo (in the male):</b> species, breed, age, season, temperature, nutrition (protein, vitamin A, Zn, Se), scrotal size, frequency of collection, exercise, disease, fever, hormones, stress and drugs.</p>
<p><b>In vitro (after collection):</b> temperature shock, light, air (oxygen), pH, osmotic pressure, water, chemicals and disinfectants, bacterial contamination, type and rate of dilution, cooling, freezing, storage and thawing.</p>
<p><b>Care:</b> use clean, warm, dry glassware; dilute promptly with isothermal extender.</p>`],

["methods of semen collection in livestock and poultry", `
<p><b>1. Artificial vagina (best for bull, buffalo, ram, buck, stallion):</b> rubber liner in a casing, filled with warm water to about 42–45°C, lubricated; the penis is guided into it as the male mounts. Gives a clean, natural ejaculate.</p>
<p><b>2. Electro-ejaculation:</b> rectal probe gives rhythmic stimulation; for males unable to mount and wild animals. More volume, lower concentration; needs care.</p>
<p><b>3. Massage of ampullae per rectum:</b> bulls; dirty, low-quality sample.</p>
<p><b>4. Gloved-hand method:</b> boar; firm pressure on the spiral tip, filtering the gel.</p>
<p><b>5. Digital manipulation:</b> dog.</p>
<p><b>6. Poultry abdominal massage</b> (Burrows and Quinn): stroke back and abdomen, squeeze the cloaca gently and collect in a tube; withhold feed beforehand to avoid contamination.</p>`],

["Silent heat is not", `
<p><b>Silent heat:</b> ovulation occurs with a normal cycle but weak or no behavioural signs, common in buffaloes, early postpartum and high-yielding cows.</p>
<p><b>Why management matters</b></p>
<ul><li>Heat is missed through too few observations, especially at night.</li>
<li>Tie stalls and slippery floors prevent mounting.</li>
<li>Negative energy balance, mineral deficiency and heat stress weaken signs.</li>
<li>Poor records.</li></ul>
<p><b>Critical view:</b> the statement is only partly true. Management is the major cause, but low oestradiol, the need for progesterone priming at the first postpartum ovulation and buffalo physiology also play a part.</p>
<p><b>Remedy:</b> watch 2–3 times daily, teaser bull, tail paint, activity sensors, balanced ration, cooling, records, rectal or ultrasound checks, PGF<sub>2α</sub> and Ovsynch.</p>`],

["early embryonic mortality in repeat", `
<p>A <b>repeat breeder</b> fails to conceive after three or more services despite normal cycles and no obvious abnormality. Causes are fertilisation failure or <b>early embryonic mortality</b> (before about day 42). Death before day 16 returns the cow to heat on time; later death delays it.</p>
<p><b>Factors</b></p>
<ul><li>Low or delayed progesterone rise.</li>
<li>Poor interferon-tau signal for maternal recognition.</li>
<li>Endometritis; vibriosis, trichomoniasis, IBR, BVD, brucellosis.</li>
<li>Heat stress.</li>
<li>Energy, mineral or vitamin deficiency; excess degradable protein.</li>
<li>Aged gametes from wrong insemination timing.</li>
<li>Chromosomal defects and inbreeding.</li></ul>
<p><b>Control:</b> timely AI, treat infection, GnRH or hCG or progesterone support, cooling and balanced feeding.</p>`],

["signs of estrus in cattle and buffaloes", `
<p><b>Cattle:</b> standing to be mounted (surest sign), mounting others, restlessness, bellowing, frequent urination, swollen vulva, clear stringy mucus, lower feed and milk.</p>
<p><b>Buffalo:</b> signs are weak; bellowing, frequent urination, teat engorgement, scanty mucus, more evident at night and early morning.</p>
<p><b>Best time:</b> mid to late oestrus, about 12–18 hours after onset (AM–PM rule: seen in morning, inseminate that evening, and vice versa).</p>
<p><b>Why:</b> ovulation occurs about 10–14 hours after oestrus ends; sperm need about 6 hours for capacitation and live about 24 hours, while the ovum stays fertile only 8–12 hours.</p>`],

["genetic drift on the conservation", `
<p>Genetic drift is the random change in gene frequency in small populations: ΔF = 1/(2N<sub>e</sub>).</p>
<ul><li>Alleles are lost or fixed by chance.</li>
<li>Heterozygosity falls and inbreeding rises.</li>
<li>Less ability to adapt to disease and climate.</li>
<li>Harmful alleles may become fixed.</li></ul>
<p><b>Remedy:</b> raise effective population size, equal sex ratio and family size, exchange of males, cryopreservation.</p>`],

["What is Hardy-Weinberg law? Describe the factors that alter", `
<p><b>Law (1908):</b> in a large, random mating population without mutation, migration or selection, gene and genotype frequencies stay constant. With frequencies p and q, genotypes are p<sup>2</sup> + 2pq + q<sup>2</sup> = 1, reached in one generation of random mating for an autosomal locus.</p>
<p><b>Factors altering it</b></p>
<ul><li><b>Mutation:</b> creates new alleles; slow change.</li>
<li><b>Migration:</b> Δq = m(q<sub>m</sub> − q<sub>0</sub>).</li>
<li><b>Selection:</b> favours some genotypes; the most powerful tool of the breeder.</li>
<li><b>Genetic drift:</b> random change in small populations.</li>
<li><b>Non-random mating:</b> inbreeding and assortative mating change genotype frequencies, not gene frequencies by themselves.</li></ul>
<p><b>Use:</b> estimating allele and carrier frequencies and testing for evolution.</p>`],

["repeated measurements distinguish", `
<p>V<sub>P</sub> = V<sub>G</sub> + V<sub>Eg</sub> (permanent) + V<sub>Es</sub> (temporary).</p>
<ul><li><b>Permanent effects</b> (e.g. a damaged udder quarter) affect all records of an animal.</li>
<li><b>Temporary effects</b> (e.g. weather in one lactation) differ between records.</li></ul>
<p>Analysis of variance on repeated records separates the <b>between-animal</b> component (V<sub>G</sub> + V<sub>Eg</sub>) from the <b>within-animal</b> component (V<sub>Es</sub>).</p>
<p><b>Repeatability:</b> r = (V<sub>G</sub> + V<sub>Eg</sub>) / V<sub>P</sub>. With n records, temporary variance is divided by n, so accuracy improves. Repeatability sets the upper limit of heritability and predicts future records (MPPA).</p>`],

["random assortment of genes", `
<ul><li><b>Linkage:</b> genes close on the same chromosome pass together; the main cause.</li>
<li><b>Suppressed crossing over:</b> inversions, or near the centromere.</li>
<li><b>Translocations:</b> only certain gametes remain viable.</li>
<li><b>Sex linkage:</b> genes travel with X or Z.</li>
<li><b>Meiotic drive:</b> one allele enters gametes more often than expected.</li></ul>
<p>Crossing over reduces linkage; recombination frequency ranges from 0 to 50%.</p>`],

["types of heritability based", `
<p>V<sub>G</sub> = V<sub>A</sub> + V<sub>D</sub> + V<sub>I</sub>.</p>
<ul><li><b>Broad sense:</b> H<sup>2</sup> = V<sub>G</sub>/V<sub>P</sub>; degree of genetic determination; useful in clones and inbred lines.</li>
<li><b>Narrow sense:</b> h<sup>2</sup> = V<sub>A</sub>/V<sub>P</sub>; measures the breeding value passed on; predicts response, R = h<sup>2</sup>S.</li></ul>
<p>h<sup>2</sup> ≤ H<sup>2</sup>. Low (below 0.2) for fertility, moderate (0.2–0.4) for milk yield, high for carcass and wool quality traits.</p>`],

["methods to estimate heritability", `
<p><b>1. Parent–offspring regression:</b> h<sup>2</sup> = 2b (one parent); h<sup>2</sup> = b (mid-parent). Intra-sire regression of daughter on dam removes sire effects.</p>
<p><b>2. Half-sib correlation:</b> h<sup>2</sup> = 4t. Most used; little dominance bias.</p>
<p><b>3. Full-sib correlation:</b> h<sup>2</sup> ≤ 2t; inflated by dominance and common environment.</p>
<p><b>4. Realised heritability:</b> h<sup>2</sup> = R/S from selection experiments.</p>
<p><b>5. Twin studies:</b> identical against fraternal twins.</p>
<p><b>6. REML with animal model:</b> uses the whole pedigree; most accurate today.</p>
<p>The estimate applies only to that population and environment; give its standard error.</p>`],

["change gene and genotype frequencies", `
<p>Systematic processes change frequencies in a predictable amount and direction.</p>
<ul><li><b>Migration:</b> Δq = m(q<sub>m</sub> − q<sub>0</sub>); e.g. crossbreeding with exotic bulls.</li>
<li><b>Mutation:</b> Δq = up − vq; equilibrium q = u/(u + v).</li>
<li><b>Selection against a recessive:</b> Δq = −sq<sup>2</sup>(1 − q) / (1 − sq<sup>2</sup>); slow when q is rare.</li></ul>
<p>Mutation and selection can balance (q ≈ √(u/s) for a recessive). Drift, by contrast, is a dispersive process: its direction cannot be predicted.</p>`],

["threshold traits is often", `
<p><b>Threshold traits</b> show discrete classes (diseased or healthy, single or twin) but have an underlying continuous liability.</p>
<ul><li>Selection response depends on the <b>incidence</b> (p): selection intensity is greatest and response best at intermediate incidence, near 50%.</li>
<li>Very rare or very common classes give little selection differential and slow progress.</li>
<li>So response changes as frequency changes.</li></ul>
<p><b>Improve by:</b> family and progeny information, controlled environment to alter incidence, liability-scale or genomic evaluation.</p>`],

["production of recombinant DNA", `
<ol><li>Isolate donor DNA or make cDNA; choose a vector (plasmid, phage, virus).</li>
<li>Cut both with the same restriction enzyme.</li>
<li>Join with DNA ligase.</li>
<li>Transfer into a host by transformation, electroporation or microinjection.</li>
<li>Select recombinants by antibiotic resistance, blue–white screening or PCR.</li>
<li>Multiply the clone, express and purify the product.</li></ol>
<p><b>Uses:</b> vaccines, bovine somatotropin, chymosin, diagnostics, transgenic animals.</p>`],

["genetic mechanism behind inbreeding", `
<p><b>Inbreeding depression</b> is the fall in performance, mainly of fitness traits, with inbreeding. Inbreeding raises homozygosity: H<sub>F</sub> = H<sub>0</sub>(1 − F).</p>
<ul><li><b>Dominance hypothesis (main):</b> harmful recessives hidden in heterozygotes become homozygous.</li>
<li><b>Overdominance:</b> loss of superior heterozygotes.</li>
<li><b>Epistasis:</b> breakdown of favourable gene combinations.</li></ul>
<p>Mean under inbreeding: M<sub>F</sub> = M<sub>0</sub> − 2FΣpqd, so loss needs directional dominance.</p>
<p><b>Why fertility and viability suffer:</b> natural selection has favoured dominant alleles for these traits, so they show much non-additive variation and low heritability. Results: lethals, embryo death, poor semen, anoestrus, weak immunity and high young-stock mortality.</p>
<p><b>Remedy:</b> outcrossing or crossbreeding, more sires, planned mating.</p>`],

["Recurrent selection and reciprocal", `
<p><b>Recurrent selection (for GCA or SCA with a tester):</b> individuals of one population are crossed to a fixed inbred tester, chosen on progeny performance, then mated within their own line; repeated in cycles. Exploits SCA with that tester.</p>
<p><b>Reciprocal recurrent selection</b> (Comstock and co-workers, 1949): two lines A and B test each other. Parents are selected on crossbred progeny and then bred within their pure line. Improves both GCA and SCA; used in poultry and pigs. Costly and lengthens the generation interval.</p>`],

["within-family selection", `
<ul><li><b>Individual (mass):</b> own phenotype; best for highly heritable traits; simple and quick.</li>
<li><b>Family:</b> whole families kept or rejected on family mean; suits low h<sup>2</sup>, large families and little common environment; used for carcass and egg traits. Risk: inbreeding.</li>
<li><b>Within-family:</b> best deviation from each family mean; suits large common environmental effects (e.g. litter weaning weight); slows inbreeding.</li></ul>
<p>Combining individual and family information (an index) is most efficient.</p>`],

["production efficiency of dairy", `
<ul><li><b>Genetic:</b> breed, merit of sire.</li>
<li><b>Physiological:</b> age at first calving, stage and number of lactation, calving interval, dry period, body condition.</li>
<li><b>Feeding:</b> energy, protein, minerals, water, feed conversion.</li>
<li><b>Health:</b> mastitis, lameness, metabolic and infectious disease.</li>
<li><b>Environment and management:</b> heat stress, housing, milking frequency, heat detection, records.</li></ul>`],

["commercial egg production", `
<ul><li><b>Stages:</b> chick (0–8 weeks, CP about 20%), grower (9–18, about 16%), layer (19 onwards, 17–18%).</li>
<li><b>Layer diet:</b> ME about 2600–2700 kcal/kg; Ca 3.5–4%; shell grit in the afternoon.</li>
<li><b>Intake:</b> about 100–120 g per bird a day; phase feeding.</li>
<li><b>Management:</b> 16 hours light, cage or deep litter, uniform pullets, beak trimming, vaccination, cool clean water, frequent egg collection, culling of non-layers.</li></ul>`],

["rabbits as meat animals", `
<ul><li><b>Breeds:</b> New Zealand White, Californian, Soviet Chinchilla, Grey Giant.</li>
<li><b>Housing:</b> wire cages, ventilated, 15–25°C; protect from heat.</li>
<li><b>Feeding:</b> forage plus pellets; CP 16–18%, fibre 12–15%; water always.</li>
<li><b>Breeding:</b> mate at 5–6 months; take the doe to the buck; gestation about 31 days; nest box; weaning at 4–6 weeks.</li>
<li><b>Health:</b> control coccidiosis, mange, pasteurellosis and enteritis.</li>
<li><b>Market:</b> about 2 kg at 12 weeks. Lean meat, prolific, low investment.</li></ul>`],

["Dairying under mixed farming", `
<p><b>Mixed farming</b> combines crops and livestock. <b>Specialised dairying</b> earns mainly from milk.</p>
<p><b>Advantages in India</b></p>
<ul><li>Uses crop residues and by-products as feed.</li>
<li>Dung improves soil; biogas and fuel.</li>
<li>Daily, regular income and insurance against crop failure.</li>
<li>Year-round family and women’s employment.</li>
<li>Low capital and risk, suited to small holdings.</li>
<li>Draught power and nutrition for the family.</li></ul>
<p><b>Limits:</b> lower yield, less mechanisation and scale.</p>
<p><b>Conclusion:</b> mixed farming suits most smallholders; specialised units suit peri-urban areas with capital, fodder and assured markets.</p>`],

["socio-economic considerations in livestock farming", `
<ul><li>Land, capital, credit and insurance.</li>
<li>Family labour and role of women.</li>
<li>Education, skills and extension access.</li>
<li>Caste, religion, food habits and traditions.</li>
<li>Markets, cooperatives, price and transport.</li>
<li>Income, employment and nutrition gains; environment.</li></ul>`],

["cost of milk production in organised", `
<p><b>Cost per litre = (total cost − value of dung, calves and empty bags) ÷ milk yield.</b></p>
<ul><li><b>Fixed cost:</b> depreciation on buildings, equipment and animals; interest; insurance; permanent staff.</li>
<li><b>Variable cost:</b> feed and fodder (about 60–70%), labour, veterinary care, breeding, water, power, miscellaneous.</li></ul>
<p><b>Organised farm:</b> use herd and account records and apportion costs between milch animals, dry animals and young stock.</p>
<p><b>Unorganised sector:</b> few records, so sample households by cost-accounting or survey method (repeated visits); value home-grown fodder and family labour at local rates and apportion joint costs with crops.</p>`],

["significance of record-keeping", `
<ul><li>Basis for selection and culling.</li>
<li>Tracks milk, growth, egg yield and reproduction.</li>
<li>Guides feeding by production.</li>
<li>Records health, vaccination and pedigree; prevents inbreeding.</li>
<li>Gives cost, profit and budgets.</li>
<li>Supports loans, insurance, traceability and research.</li></ul>`],

["Socio-economic concepts of chicken egg", `
<ul><li>India is among the top egg producers; production is concentrated in southern states.</li>
<li>Commercial farms supply most eggs; backyard poultry supports rural poor and women.</li>
<li>Cheap, high-quality protein against malnutrition; mid-day meals.</li>
<li>Employment in feed, hatchery, farm and trade; quick returns.</li>
<li>Issues: feed price, price swings (NECC declares prices), bird flu, low cold storage, rural–urban consumption gap, food taboos, welfare concerns.</li></ul>`],

["investment, receipts and expenditure", `
<p><b>Investment (capital)</b></p>
<ul><li>Land, sheds, stores, animals, machinery, milking and water equipment.</li></ul>
<p><b>Receipts (income)</b></p>
<ul><li>Main: sale of milk and products.</li>
<li>Other: calves, culled animals, dung or biogas, empty bags, surplus fodder; closing stock appreciation.</li></ul>
<p><b>Expenditure</b></p>
<ul><li><b>Fixed:</b> depreciation, interest, insurance, taxes, rent, regular salaries.</li>
<li><b>Variable:</b> feed, fodder, casual labour, medicines, AI, power, water, repairs, transport.</li></ul>
<p><b>Net profit = total receipts − total expenditure.</b></p>`],

["training needs of rural farmers", `
<p><b>Training need = required level − present level</b> of knowledge, skill and attitude.</p>
<ul><li>Methods: interview, questionnaire, knowledge and skill tests, field observation, group discussion, PRA.</li>
<li>Sources: key informants, records, veterinary and KVK staff.</li>
<li>Rank needs with a Training Need Index (most needed, needed, not needed).</li>
<li>Prioritise by importance, number affected and feasibility.</li></ul>`],

["effectiveness of extension education methods", `
<ul><li><b>Education:</b> low literacy favours demonstrations and audio-visuals.</li>
<li><b>Income and holding:</b> decide capacity to adopt.</li>
<li><b>Caste, gender and social status:</b> affect access and participation.</li>
<li><b>Age, experience, beliefs:</b> affect attitude to change.</li>
<li><b>Social participation and leaders:</b> speed diffusion.</li>
<li><b>Media, language, distance and time:</b> affect reach.</li></ul>
<p>Combine methods and fit timing and language to the audience.</p>`],

["empower rural individuals", `
<p><b>For:</b> extension is “helping people to help themselves”; it builds skills, confidence, leadership, self-help groups, cooperatives and informed decisions.</p>
<p><b>Against:</b> top-down, target-driven or subsidy-linked work, and free inputs, can create reliance on agencies.</p>
<p><b>Verdict:</b> extension empowers when it is participatory, need-based, uses local leaders and gradually withdraws support, as dairy cooperatives show.</p>`],

["reluctance to participate", `
<ul><li>Find the cause: fear of injury, loss of milk, abortion, cost or past failure.</li>
<li>Explain benefits and risks in the local language.</li>
<li>Start with a willing opinion leader’s animal.</li>
<li>Use skilled, gentle handling and safe, proven practices.</li>
<li>Offer follow-up care, insurance or compensation where possible.</li>
<li>Show results; obtain consent and never force.</li></ul>`],

["role does gender play", `
<p>Women do much of the feeding, cleaning, milking and young-stock care, yet have less access to technology.</p>
<ul><li><b>Barriers:</b> little ownership or credit, low literacy, time burden, limited mobility, mostly male extension staff, tools not designed for women.</li>
<li><b>Effect:</b> slow and unequal adoption.</li>
<li><b>Remedies:</b> women’s dairy cooperatives and SHGs, women extension workers, convenient timings, drudgery-reducing tools, assets and credit in women’s names.</li></ul>`],

["National Livestock Health and Disease Control Programme", `
<p><b>LHDCP</b> is a central scheme to prevent and control animal diseases. The revision approved in March 2025 (outlay ₹3,880 crore for 2024–25 and 2025–26) has three components:</p>
<ul><li><b>NADCP</b> (launched 2019): vaccination and surveillance against FMD and brucellosis.</li>
<li><b>LH&amp;DC:</b> Critical Animal Disease Control (e.g. PPR, classical swine fever), veterinary hospitals and Mobile Veterinary Units, and Assistance to States (ASCAD).</li>
<li><b>Pashu Aushadhi:</b> affordable generic veterinary medicines.</li></ul>
<p><b>Significance:</b> less production loss, better trade, doorstep care and farmer income.</p>`],

["Participatory Rural Appraisal", `
<p><b>PRA:</b> local people analyse their own situation and plan; outsiders facilitate (popularised by Robert Chambers).</p>
<ul><li><b>Spatial:</b> social map, resource map, transect walk.</li>
<li><b>Temporal:</b> time line, trend analysis, seasonal calendar, daily activity schedule.</li>
<li><b>Relational:</b> Venn diagram, cause–effect diagram, flow chart.</li>
<li><b>Ranking:</b> matrix, pairwise, wealth ranking.</li>
<li><b>Others:</b> focus group, semi-structured interview.</li></ul>
<p><b>Principles:</b> triangulation, learning from people, flexibility, on-the-spot analysis.</p>`],

["histological features of basic tissues", `
<ul><li><b>Epithelium:</b> closely packed cells, little matrix, on a basement membrane, avascular, polar, with junctions. Simple or stratified; squamous, cuboidal, columnar; also glands.</li>
<li><b>Connective:</b> few cells (fibroblasts, macrophages, mast, plasma, fat cells), abundant ground substance and collagen, elastic and reticular fibres. Includes cartilage, bone and blood.</li>
<li><b>Muscle:</b> skeletal (long, striated, many peripheral nuclei, voluntary); cardiac (branched, central nucleus, intercalated discs); smooth (spindle, single central nucleus, no striations).</li>
<li><b>Nervous:</b> neurons (soma with Nissl substance, dendrites, axon) and neuroglia; myelin and synapses.</li></ul>`],

["formation of foetal membranes in mammals with", `
<p>Four membranes arise from the trophoblast and germ layers.</p>
<ul><li><b>Yolk sac</b> (endoderm + splanchnic mesoderm): early nutrition, first blood cells, germ cells.</li>
<li><b>Amnion</b> (ectoderm + somatic mesoderm): folds rise over the embryo and fuse; fluid cushions and prevents adhesion.</li>
<li><b>Chorion</b> (trophoblast + somatic mesoderm): outermost; exchange with the uterus.</li>
<li><b>Allantois</b> (hindgut outgrowth): stores urine, carries umbilical vessels, fuses with chorion to form the chorioallantoic placenta.</li></ul>
<p><b>Diagram (outer to inner):</b> chorion → allantoic cavity → amnion → amniotic cavity → embryo; yolk sac ventrally.</p>`],

["Twinning during embryonic", `
<ul><li><b>Dizygotic (fraternal):</b> two ova, two sperm; genetically like sibs; most twins in cattle.</li>
<li><b>Monozygotic (identical):</b> one zygote splits at the two-cell, inner cell mass or embryonic disc stage; same sex.</li>
<li><b>Incomplete splitting:</b> conjoined twins.</li>
<li><b>Freemartin:</b> female co-twin of a male in cattle; chorionic vessels fuse, male AMH and hormones make her sterile (over 90%).</li></ul>
<p><b>Factors:</b> breed, heredity, parity, nutrition, superovulation.</p>`],

["in vitro staining for histological", `
<p>In vitro staining means staining cells or tissues outside the body.</p>
<p><b>Living cells (supravital):</b> Janus green B for mitochondria, neutral red for vacuoles, new methylene blue for reticulocytes.</p>
<p><b>Fixed tissue (H&amp;E)</b></p>
<ol><li>Fix in 10% neutral buffered formalin.</li>
<li>Dehydrate in ascending alcohols.</li>
<li>Clear in xylene.</li>
<li>Embed in paraffin; section at 4–6 µm.</li>
<li>Deparaffinise and rehydrate.</li>
<li>Haematoxylin (nuclei blue), differentiate, blue; eosin (cytoplasm pink).</li>
<li>Dehydrate, clear and mount.</li></ol>
<p><b>Special stains:</b> PAS, Masson’s trichrome, Sudan (frozen sections), silver.</p>`],

["superficial lymph nodes of ox", `
<ul><li><b>Parotid:</b> ventral to the jaw joint, partly under the parotid gland.</li>
<li><b>Mandibular:</b> medial to the angle of the mandible.</li>
<li><b>Superficial cervical (prescapular):</b> in front of the shoulder joint, under brachiocephalicus and omotransversarius.</li>
<li><b>Subiliac (prefemoral):</b> at the front edge of tensor fasciae latae, above the stifle.</li>
<li><b>Superficial inguinal:</b> mammary (above the rear udder) in cow; scrotal (behind the spermatic cord) in bull.</li></ul>
<p><b>Use:</b> palpation in clinical examination and incision in meat inspection.</p>`],

["ovary and oviduct of fowl", `
<p>Only the <b>left</b> ovary and oviduct are functional.</p>
<p><b>Ovary:</b> below the cranial lobe of the left kidney; a bunch of grapes of follicles of many sizes; each large follicle has a stigma where it ruptures.</p>
<p><b>Oviduct (about 60–70 cm)</b></p>
<ul><li>Infundibulum: catches the ovum; fertilisation (about 15–30 min).</li>
<li>Magnum: longest; albumen (about 3 h).</li>
<li>Isthmus: shell membranes (about 1.25 h).</li>
<li>Uterus (shell gland): shell and pigment (about 20 h).</li>
<li>Vagina: cuticle; sperm storage tubules at the junction; opens into the cloaca.</li></ul>
<p><b>Diagram:</b> ovary → infundibulum → magnum → isthmus → uterus → vagina → cloaca.</p>`],

["stay apparatus and bow", `
<p><b>Stay apparatus:</b> muscles, tendons and ligaments that let a horse stand with little effort.</p>
<ul><li><b>Forelimb:</b> serratus ventralis suspends the trunk; biceps with lacertus fibrosus fixes shoulder and carpus; suspensory ligament, check ligaments and sesamoidean ligaments support the fetlock.</li>
<li><b>Hindlimb:</b> patella locks over the medial trochlear ridge of femur; reciprocal apparatus (peroneus tertius and superficial digital flexor) links stifle and hock.</li></ul>
<p><b>Bow and string:</b> the thoracolumbar vertebrae and epaxial muscles form the bow; the linea alba, abdominal muscles (mainly rectus) form the string; neck and hindlimb muscles adjust tension. It supports the viscera and rider and keeps the back from sagging.</p>`],

["pelvic cavity in male and female bovines", `
<p><b>Boundaries:</b> roof, sacrum and first coccygeal vertebrae; floor, pubis and ischium; sides, ilium and sacrosciatic ligament; inlet, sacral promontory, ilial shafts and pubic brim; outlet, coccygeal vertebrae, sacrosciatic ligaments and ischial arch.</p>
<p><b>Common contents:</b> rectum, urinary bladder (when empty or partly full), ureters, vessels, nerves, lymph nodes.</p>
<ul><li><b>Male:</b> vesicular glands, prostate, bulbourethral glands, ampullae, pelvic urethra.</li>
<li><b>Female:</b> vagina, vestibule, urethra, part of uterus in young non-pregnant cows.</li></ul>`],

["Drugs acting on fluid balance", `
<ul><li><b>Crystalloids:</b> 0.9% saline, Ringer’s lactate, dextrose, hypertonic saline.</li>
<li><b>Colloids:</b> dextran, gelatin, hydroxyethyl starch, plasma.</li>
<li><b>Electrolytes and buffers:</b> KCl, calcium salts, sodium bicarbonate, oral rehydration salts.</li>
<li><b>Diuretics:</b> loop (furosemide), thiazide, potassium-sparing (spironolactone), osmotic (mannitol).</li>
<li><b>Hormonal:</b> vasopressin or desmopressin; mineralocorticoids.</li></ul>
<p><b>Uses:</b> dehydration, shock, acidosis, oedema. Monitor for overload.</p>`],

["ideal antimicrobial agent", `
<p><b>Ideal properties:</b> selective toxicity; bactericidal; suitable spectrum; slow resistance; good absorption and tissue penetration; adequate half-life; stable; not inactivated by pus; no allergy or organ toxicity; short residues; cheap.</p>
<p><b>Classification</b></p>
<ul><li><b>Source:</b> natural, semisynthetic, synthetic.</li>
<li><b>Action:</b> bactericidal (β-lactams, aminoglycosides, fluoroquinolones) or bacteriostatic (tetracyclines, chloramphenicol, sulphonamides).</li>
<li><b>Spectrum:</b> narrow (penicillin G) or broad (tetracyclines).</li>
<li><b>Target organism:</b> antibacterial, antifungal, antiviral, antiprotozoal.</li>
<li><b>Killing pattern:</b> time-dependent (β-lactams) or concentration-dependent (aminoglycosides).</li></ul>`],

["antimicrobial agents by mechanism of action", `
<ul><li><b>Cell wall:</b> penicillins, cephalosporins, vancomycin, bacitracin.</li>
<li><b>Cell membrane:</b> polymyxins; antifungal polyenes (amphotericin B).</li>
<li><b>30S ribosome:</b> aminoglycosides, tetracyclines.</li>
<li><b>50S ribosome:</b> macrolides, lincosamides, chloramphenicol, florfenicol.</li>
<li><b>Nucleic acid:</b> fluoroquinolones (DNA gyrase), rifampicin (RNA polymerase), metronidazole (DNA damage).</li>
<li><b>Antimetabolites:</b> sulphonamides (dihydropteroate synthase), trimethoprim (dihydrofolate reductase).</li></ul>`],

["clinical use of atropine", `
<p><b>Atropine</b> is a belladonna alkaloid that competitively blocks muscarinic receptors.</p>
<p><b>Actions:</b> faster heart rate; dry secretions; bronchodilation; less gut motility; mydriasis; CNS stimulation at high dose.</p>
<p><b>Uses</b></p>
<ul><li>Preanaesthetic to reduce secretions and vagal bradycardia.</li>
<li>Antidote in organophosphate and carbamate poisoning (given to effect).</li>
<li>Mydriatic and for uveitis; antispasmodic.</li></ul>
<p><b>Cautions:</b> ruminal stasis and bloat in ruminants, colic in horses, glaucoma, tachycardia; some rabbits destroy it with atropinesterase.</p>`],

["Esophagitis in cow", `
<p><b>Etiology:</b> rough stomach tube or probang, choke, hot or caustic drenches, reflux, and infections (BVD/mucosal disease, IBR, papular stomatitis, MCF).</p>
<p><b>Pathogenesis:</b> mucosal injury → inflammation, spasm and ulcers → painful swallowing; deep damage may cause perforation, cellulitis or stricture.</p>
<p><b>Signs:</b> salivation, painful repeated swallowing, extended neck, regurgitation, anorexia, neck swelling, bloat.</p>
<p><b>Diagnosis:</b> history, palpation, endoscopy, contrast radiography.</p>
<p><b>Treatment:</b> remove cause, soft gruel, antimicrobials, NSAIDs, parenteral fluids; no forceful tubing.</p>`],

["dietary iodine supplementation", `
<ul><li>Needed for thyroxine (T4) and T3, which control metabolism, growth, heat production, reproduction and fetal brain development.</li>
<li>Soils and fodders in hilly and flood-washed areas are deficient; goitrogens (brassicas, linseed) add to it.</li>
<li><b>Deficiency:</b> goitre, stillbirth, weak or hairless young, poor growth and milk, anoestrus, low libido, reduced hatchability.</li>
<li><b>Supply:</b> iodised salt or mineral mixture (potassium or calcium iodate); avoid excess.</li></ul>`],

["Acetonaemia in buffalo", `
<p><b>Factors:</b> negative energy balance in high yielders, usually 2–6 weeks after calving; poor or butyric silage; over-fat at calving; other disease reducing appetite; cobalt deficiency.</p>
<p><b>Signs:</b> drop in milk and appetite (refuses concentrate first), weight loss, firm dung, acetone smell; nervous form with licking, circling, head pressing.</p>
<p><b>Diagnosis:</b> Rothera’s test on urine or milk; blood β-hydroxybutyrate raised (above about 1.2 mmol/L); low glucose.</p>
<p><b>Differentials:</b> displaced abomasum, traumatic reticuloperitonitis, indigestion, rabies, listeriosis, hypomagnesaemia.</p>
<p><b>Treatment:</b> intravenous 50% dextrose, oral propylene glycol, glucocorticoids, vitamin B<sub>12</sub>. Prevent by correct transition feeding.</p>`],

["nervous system diseases; list methods", `
<p><b>Manifestations</b></p>
<ul><li>Mental state: excitement, mania, depression, coma.</li>
<li>Involuntary movements: tremor, convulsions, nystagmus.</li>
<li>Posture and gait: head tilt, circling, ataxia, opisthotonus.</li>
<li>Motor: paresis, paralysis.</li>
<li>Sensory and autonomic: hyperaesthesia, anaesthesia, blindness, abnormal pupils.</li></ul>
<p><b>Examination:</b> history, behaviour, gait and posture, cranial nerve tests, postural reactions, spinal reflexes (patellar, withdrawal, panniculus, anal), pain perception, ophthalmoscopy, CSF analysis, radiography, myelography, CT or MRI, electrodiagnostics.</p>`],

["vitamin E deficiency in poultry", `
<ul><li><b>Encephalomalacia (crazy chick disease):</b> ataxia, head retraction or twisting, falling, paralysis.</li>
<li><b>Exudative diathesis:</b> greenish-blue subcutaneous oedema (also selenium).</li>
<li><b>Muscular dystrophy:</b> pale streaks in breast muscle (with sulphur amino acid lack).</li>
<li><b>Breeders:</b> low fertility and hatchability, embryo death.</li></ul>`],

["treatment of impaction in bovines", `
<p>Impaction is mainly of the rumen or omasum, from dry coarse roughage, low water, plastics or sudden feed change.</p>
<p><b>Signs:</b> anorexia, reduced rumination, firm doughy left flank, rumen atony, scant hard dung, dullness, drop in milk, mild bloat.</p>
<p><b>Treatment:</b> water and good roughage in small amounts; saline purgative (magnesium sulphate) or liquid paraffin; fluids; rumenotorics; B-complex and antihistaminics; rumen cud transfer. Rumenotomy if severe or due to foreign material.</p>`],

["Abomasal displacement in cows: etiology, signs", `
<p><b>Etiology:</b> high concentrate and low fibre, abomasal atony, hypocalcaemia, ketosis, metritis, more room after calving. Common in early lactation high yielders. LDA is far commoner than RDA.</p>
<p><b>Signs:</b> off concentrate, low milk, ketosis, scant dung; “ping” on percussion with auscultation over the last ribs (left in LDA, right in RDA). RDA with volvulus is acute, with shock.</p>
<p><b>Diagnosis:</b> ping, Liptak test (pH), ultrasound, rectal examination; hypochloraemic hypokalaemic alkalosis.</p>
<p><b>Treatment:</b> rolling (LDA), surgical correction with omentopexy or abomasopexy, calcium, fluids with KCl, treat ketosis.</p>`],

["Hypomagnesemic tetany: causes", `
<p><b>Causes:</b> lush, heavily K- and N-fertilised pasture (grass tetany), low Mg intake, starvation, cold wet weather, calves on prolonged milk diet.</p>
<p><b>Signs:</b> excitement, muscle twitching, staggering, convulsions, frothing, loud heart sounds; sudden death.</p>
<p><b>Diagnosis:</b> signs, low serum Mg (below about 1.1 mg/dL in clinical cases), low urine or CSF Mg.</p>
<p><b>Treatment:</b> calcium–magnesium borogluconate slowly IV, magnesium sulphate subcutaneously, sedation; handle quietly.</p>
<p><b>Prevention:</b> daily magnesium oxide, limit potash fertiliser, feed hay, give shelter.</p>`],

["avian influenza on poultry", `
<p><b>Effect:</b> highly pathogenic H5 and H7 cause very high mortality, egg drop, culling, trade bans, lost jobs and public fear; some strains infect humans.</p>
<p><b>Control:</b> notify; cull infected and exposed birds (India: within 1 km), dispose safely, disinfect, restrict movement, surveillance to 10 km, biosecurity, compensation. Routine vaccination is not practised in India.</p>
<p><b>WHO guidance (One Health, with WOAH and FAO):</b> surveillance and early reporting, PPE for workers, monitoring and antiviral treatment of exposed people, avoid sick or dead birds, cook poultry and eggs thoroughly, share virus information.</p>`],

["Hemorrhagic septicemia in buffaloes", `
<p><b>Etiology:</b> <i>Pasteurella multocida</i> B:2 (Asia); stress of monsoon, work and transport. Buffaloes are more susceptible.</p>
<p><b>Signs:</b> high fever, salivation, nasal discharge, hot painful swelling of throat and brisket, dyspnoea, death within 1–2 days.</p>
<p><b>Lesions:</b> gelatinous oedema, widespread petechiae, swollen haemorrhagic lymph nodes, pneumonia.</p>
<p><b>Diagnosis:</b> bipolar organisms in blood smear, culture, PCR.</p>
<p><b>Control:</b> early sulphonamides, oxytetracycline or ceftiofur; vaccinate before the monsoon (oil adjuvant or alum precipitated); isolate, disinfect, dispose carcasses.</p>`],

["Biological samples for laboratory", `
<ul><li><b>Blood (EDTA):</b> haematology, smears, PCR.</li>
<li><b>Serum:</b> biochemistry, ELISA.</li>
<li><b>Urine:</b> urinalysis, ketones.</li>
<li><b>Faeces:</b> flotation, sedimentation, culture.</li>
<li><b>Milk:</b> CMT, somatic cell count, culture.</li>
<li><b>Skin scrapings:</b> KOH mount for mites and fungi.</li>
<li><b>Swabs:</b> culture, sensitivity, virus detection.</li>
<li><b>Rumen fluid:</b> pH, protozoal activity.</li>
<li><b>Tissues:</b> 10% formalin for histopathology; on ice for isolation.</li></ul>
<p><b>Rules:</b> collect before treatment, sterile, labelled, cold chain, with history.</p>`],

["Conventional vaccines and the diseases", `
<ul><li><b>Live attenuated:</b> PPR, goat pox, sheep pox, classical swine fever, brucellosis (S19), Ranikhet (F1, LaSota, R2B), Marek’s, infectious bursal disease, fowl pox.</li>
<li><b>Killed:</b> FMD, HS, black quarter, enterotoxaemia, rabies (cell culture).</li>
<li><b>Spore:</b> anthrax (Sterne strain).</li>
<li><b>Toxoid:</b> tetanus.</li></ul>
<p>Live vaccines give longer immunity but need a cold chain; killed ones are safer but need boosters.</p>`],

["control an infectious outbreak", `
<ol><li>Visit, take history, confirm it is an outbreak.</li>
<li>Make a tentative diagnosis; collect samples.</li>
<li>Notify authorities.</li>
<li>Isolate sick and suspects; quarantine; stop movement.</li>
<li>Treat the sick; ring vaccinate the healthy where suitable.</li>
<li>Disinfect; destroy carcasses, litter and discharges safely.</li>
<li>Control vectors, protect handlers.</li>
<li>Trace the source, keep records, educate farmers.</li></ol>`],

["Repair of femur fracture", `
<p>Difficult in an adult Murrah because of weight and heavy muscles; prognosis is guarded.</p>
<ul><li><b>Assess:</b> radiographs, site, type, open or closed, value of animal.</li>
<li><b>Anaesthesia:</b> general, or sedation with epidural.</li>
<li><b>Fixation:</b> open reduction through a lateral approach with dynamic compression or locking plates (often two) or interlocking nail. External casts cannot immobilise the femur.</li>
<li><b>Aftercare:</b> antibiotics, analgesics, deep bedding, sling support, turning, check radiographs.</li></ul>
<p>Salvage or euthanasia is considered if comminuted or recumbent.</p>`],

["non-union of broken bones", `
<ul><li><b>Mechanical:</b> poor immobilisation, wide gap, soft tissue between ends, implant failure, early weight bearing.</li>
<li><b>Biological:</b> poor blood supply, infection, bone loss.</li>
<li><b>Systemic:</b> old age, malnutrition, Ca, P or vitamin D lack, endocrine disease, corticosteroids.</li></ul>`],

["OIE standard setting", `
<p>WOAH (formerly OIE) standards are set out in the Terrestrial and Aquatic Animal Health Codes and Manuals, and recognised by the WTO SPS Agreement.</p>
<ol><li>A need is raised by a Member, commission or partner.</li>
<li>Expert or ad hoc groups draft the text using science.</li>
<li>A Specialist Commission reviews it.</li>
<li>The draft goes to Members for comment.</li>
<li>It is revised, sometimes over several rounds.</li>
<li>The World Assembly of Delegates adopts it at the annual General Session.</li>
<li>It is published and reviewed as knowledge changes.</li></ol>`],

["Emerging zoonotic diseases: prevalence and effects", `
<p>Emerging zoonoses are new or rapidly rising in range or incidence. About three quarters of emerging human infections come from animals.</p>
<ul><li><b>In India:</b> avian influenza, Nipah (Kerala), Kyasanur Forest disease, Crimean–Congo haemorrhagic fever, scrub typhus, leptospirosis; COVID-19 globally.</li>
<li><b>Drivers:</b> deforestation, wildlife contact, intensive farming, trade, climate change.</li>
<li><b>Effects on animals:</b> illness, death, culling, lost production.</li>
<li><b>Effects on humans:</b> illness and death, occupational risk, cost, trade and travel loss.</li></ul>
<p><b>Answer:</b> One Health surveillance and early warning.</p>`],

["Methods of disease transmission and control", `
<p><b>Transmission</b></p>
<ul><li><b>Direct:</b> contact, droplets, bites, coitus, transplacental.</li>
<li><b>Indirect:</b> vehicle (food, water, fomites), vector (mechanical or biological), airborne droplet nuclei and dust, soil.</li>
<li><b>Vertical</b> (parent to offspring) or <b>horizontal</b>.</li></ul>
<p><b>Control at three links</b></p>
<ul><li><b>Source:</b> diagnosis, isolation, treatment, culling.</li>
<li><b>Route:</b> quarantine, disinfection, hygiene, vector control, pasteurisation.</li>
<li><b>Host:</b> vaccination, chemoprophylaxis, nutrition, resistant breeds.</li></ul>`],

["Milk and meat borne diseases and their control", `
<ul><li><b>Milk:</b> tuberculosis, brucellosis, Q fever, salmonellosis, listeriosis, campylobacteriosis, staphylococcal and streptococcal illness.</li>
<li><b>Meat:</b> salmonellosis, anthrax, taeniasis/cysticercosis, trichinellosis, <i>E. coli</i> O157, clostridial poisoning, toxoplasmosis.</li></ul>
<p><b>Control:</b> healthy tested herds, vaccination, clean milking, pasteurisation, cold chain, ante- and post-mortem inspection, condemnation, hygienic slaughter, thorough cooking, GMP, HACCP, FSSAI standards.</p>`],

["Classification of zoonoses by etiological", `
<ul><li><b>Bacterial:</b> anthrax, brucellosis, tuberculosis, leptospirosis.</li>
<li><b>Viral:</b> rabies, avian influenza, Nipah, Japanese encephalitis.</li>
<li><b>Rickettsial:</b> scrub typhus, Indian tick typhus.</li>
<li><b>Chlamydial:</b> psittacosis.</li>
<li><b>Fungal:</b> ringworm.</li>
<li><b>Parasitic:</b> toxoplasmosis (protozoa), hydatidosis, taeniasis (helminths), scabies (arthropod).</li>
<li><b>Prion:</b> variant CJD from BSE.</li></ul>
<p>Q fever is now grouped with bacteria (<i>Coxiella</i>).</p>`],

["cohort, case-control and cross-sectional studies", `
<ul><li><b>Cross-sectional:</b> exposure and disease measured at one time; gives prevalence; quick and cheap; cannot show which came first.</li>
<li><b>Case-control:</b> starts from diseased and healthy, looks back at exposure; good for rare diseases; gives odds ratio; recall and selection bias.</li>
<li><b>Cohort:</b> follows exposed and unexposed forward; gives incidence and relative risk; strongest for cause; costly, long, drop-outs.</li></ul>
<p><b>Significance:</b> identify risk factors and guide control programmes.</p>`],

["sources and signs of water pollution", `
<p><b>Types of pollution:</b> air, water, soil, noise, thermal, radioactive.</p>
<p><b>Sources:</b> sewage, dung and farm effluent, fertilisers, pesticides, industrial waste, heavy metals, oil.</p>
<p><b>Signs:</b> colour, bad smell, turbidity, foam, algal bloom, dead fish, illness in animals.</p>
<p><b>Measurement</b></p>
<ul><li>Physical: turbidity, temperature, total dissolved solids.</li>
<li>Chemical: pH, dissolved oxygen, BOD, COD, hardness, nitrate, chloride, metals.</li>
<li>Biological: coliform count (MPN, membrane filtration).</li></ul>`],

["suspected rabid dog carcass", `
<ul><li>Use pre-vaccinated staff with gloves, mask, goggles and apron.</li>
<li><b>Sample:</b> brain, especially brain stem, hippocampus and cerebellum. If the brain cannot be removed, send the whole head.</li>
<li><b>Preserve:</b> on ice for FAT; 50% glycerol saline for virus tests; 10% formalin for histopathology.</li>
<li><b>Dispatch:</b> leak-proof triple packing, biohazard label, ice box, history and bite details, by messenger to an authorised laboratory.</li>
<li>Burn or deeply bury the carcass with lime; disinfect.</li></ul>`],

["Housing requirements for pregnant and milking", `
<ul><li><b>Milking cow:</b> covered 3.5 m<sup>2</sup>, open 7 m<sup>2</sup>; manger space about 60–75 cm.</li>
<li><b>Advanced pregnant cow:</b> separate calving box, about 12 m<sup>2</sup> covered and 12 m<sup>2</sup> open, soft bedding.</li>
<li><b>Both:</b> non-slip sloping floor, drain, east–west long axis, ventilation, shade, clean water, fans or foggers in summer.</li></ul>
<p>Move pregnant cows to the box 1–2 weeks before calving.</p>`],

["Veterolegal aspects of sudden death", `
<ul><li><b>Causes to exclude:</b> lightning, electrocution, snake bite, poisoning, anthrax, HS, bloat, hypomagnesaemia, injury, malice.</li>
<li>Act on written police or owner request; identify the animal; take history; inspect the site.</li>
<li>Rule out anthrax by blood smear before opening.</li>
<li>Do a full post-mortem in daylight; collect and seal samples with chain of custody.</li>
<li>Report cause, time since death and findings; relevant for insurance and criminal cases.</li></ul>`],

["brooder house of chicken", `
<ul><li><b>Temperature:</b> about 33–35°C in week 1, lowered about 3°C weekly until ambient.</li>
<li><b>Floor space:</b> about 0.05 m<sup>2</sup> per chick at first, increasing with age.</li>
<li>Draught-free with good ventilation; RH 50–70%.</li>
<li>Dry litter about 5 cm; chick guard.</li>
<li>Enough feeders and drinkers; light 23–24 hours at first.</li>
<li>Clean, disinfect and pre-heat; keep away from adults; rat-proof.</li></ul>`],

["acceptability of indigenous livestock", `
<ul><li>Heat tolerance: loose skin, hump, more sweat glands, lower metabolic heat.</li>
<li>Resistance to ticks and tropical diseases.</li>
<li>Thrive on coarse fodder and little water; walk long distances.</li>
<li>Good feed use, longevity, draught power.</li>
<li>Examples: Sahiwal, Gir, Red Sindhi, Tharparkar; Black Bengal goat.</li></ul>
<p><b>Limit:</b> lower average yield. <b>Conclusion:</b> well justified; improve by selection, as under Rashtriya Gokul Mission.</p>`],

["blood stains for veterolegal", `
<p><b>Physical:</b> colour (red to brown with age), shape and pattern (drops, splashes), fluorescence; rule out rust or paint.</p>
<p><b>Chemical</b></p>
<ul><li>Screening: benzidine, Kastle–Meyer (phenolphthalein), luminol.</li>
<li>Confirmatory: Teichmann (haemin crystals), Takayama (haemochromogen), spectroscopy.</li></ul>
<p><b>Microscopic:</b> mammalian RBCs are non-nucleated (camel oval); birds, fish and reptiles nucleated.</p>
<p><b>Species:</b> precipitin test, gel diffusion, DNA (PCR).</p>
<p>Dry, pack in paper, seal and keep chain of custody.</p>`]
];

const style = document.createElement("style");
style.textContent = "details.ans{margin:.4em 0 1.2em;border-left:3px solid currentColor;padding-left:.8em}details.ans summary{cursor:pointer;font-weight:600}details.ans p,details.ans ul{margin:.6em 0;line-height:1.6}";
document.head.appendChild(style);

const blocks = [...document.querySelectorAll("p,li,div")];
A.forEach(([key, html]) => {
  const hits = blocks.filter(el => el.textContent.includes(key));
  // smallest matching element = the question itself
  hits.sort((a, b) => a.textContent.length - b.textContent.length);
  const q = hits[0];
  if (!q) return;
  const d = document.createElement("details");
  d.className = "ans";
  d.innerHTML = "<summary>Show answer</summary>" + html;
  if (q.tagName === "LI") q.appendChild(d); else q.after(d);
});

// remove junk lines picked up from the scans
blocks.filter(el => el.tagName !== "DIV" && el.textContent.includes("optionalprovince.com"))
  .forEach(el => el.remove());
})();
