'use strict';
/* Courses: [id, name, blurb, topic ids from easiest to hardest] */
const courses=[
['weird-brain','Your weird brain','Catch your own eyes and mind getting it wrong.','brain blind-spot afterimage size-illusions shadow-colours gestalt moving-dots colour-vision change-blindness object-tracking'],
['learn-better','How to actually learn','Memory, focus, sleep and why cramming fails.','memory-span forgetting-curve reaction-time stroop flow stress-curve sleep-cycles body-clock dunning-kruger'],
['bad-decisions','Why we make bad decisions','The traps that catch everyone, including you.','anchoring loss-aversion sunk-cost halo-effect placebo variable-rewards confirmation-bias two-systems bayes-theorem p-hacking'],
['people','How people behave in groups','Habits, crowds, trust and personality.','conditioning habit-loop big-five conformity bystander-effect cognitive-dissonance prisoners-dilemma'],
['ai-zero','How AI works','From one fake neuron to a chatbot.','perceptron gradient-descent overfitting convolution tokens embeddings next-word neural-network backpropagation attention chatbot-training diffusion-models scaling-laws'],
['ai-real','AI in real life','What it is good at, and how it goes wrong.','recommenders decision-trees clustering context-window hallucination retrieval biased-data reinforcement-learning genetic-algorithm tree-search adversarial-examples reward-hacking'],
['around-house','Around the house','Every box that hums, clicks or flushes.','toilet washing-machine fridge microwave-oven induction-cooktop thermostat pressure-cooker robot-vacuum cordless-drill smoke-alarm combination-lock'],
['pocket','What is in your pocket','Everything your phone does without telling you.','smartphone touchscreen fingerprint-sensor wifi qr-code barcode tap-to-pay camera game-controller e-ink gps led laser lcd-screen flash-memory'],
['simple-genius','Small and clever','Cheap little things that took a genius.','zipper velcro click-pen lock sunscreen glue sewing-machine mechanical-watch'],
['cars','Take apart a car','And a bike, while we are there.','car-engine gears hydraulic-brakes airbag traffic-sensor electric-motor differential bike-balance'],
['big-machines','Big machines','Buildings, planes and things that lift.','photocopier elevator escalator arch-bridge roller-coaster airliner sonic-boom jet-engine skyscraper-damper rocket-engine'],
['music-machines','Sound and music','From a shaking string to a speaker cone.','standing-waves piano vinyl-record loudspeaker hearing resonance fourier-series'],
['power','Where power comes from','Follow the electricity back to its source.','electric-field induction transformer power-grid wind-turbine solar-panel heat-engine nuclear-reactor fusion-reactor'],
['wild-planet','Violent planet','What moves, shakes and erupts.','inside-earth plate-tectonics earthquake-waves volcanoes tsunamis rock-cycle river-bends deep-time magnetic-field-earth'],
['weather','Reading the sky','Why the weather does what it does.','why-sky-blue rainbows water-cycle cloud-formation lightning seasons snowflakes coriolis hurricanes el-nino'],
['climate','Climate, clearly','The physics first, then the consequences.','greenhouse-effect carbon-cycle sea-level bushfires ozone ice-albedo ocean-conveyor ocean-acidification ice-ages'],
['ecosystems','How living things hold together','Food webs, invaders and tipping points.','energy-pyramid trophic-cascade invasive-species algal-blooms plastic-lifetime coral-bleaching predator-prey'],
['chem-bonds','Chemistry from bonds up','Start at what an atom wants.','what-makes-an-element periodic-table bond-tug-of-war salt-crystal metallic-bonding double-bonds hydrogen-bonds why-bonds-form molecule-shapes molecular-orbitals'],
['chem-reactions','Making things react','Speed, heat, acids and batteries.','states-of-matter why-ice-floats salt-on-ice gas-laws dissolving the-mole limiting-reagent exothermic reaction-rates ph-scale redox catalysts equilibrium buffers battery electrolysis free-energy'],
['chem-carbon','Carbon and everyday chemistry','Plastic, soap, diamonds and smells.','carbon-forms carbon-chains polymers soap flame-colours chromatography functional-groups chirality benzene distillation mass-spectrometer'],
['bio-cell','Inside a cell','The busiest place you will never see.','cell-size animal-cell diffusion osmosis atp respiration photosynthesis leaf sodium-pump enzymes atp-synthase'],
['bio-dna','DNA to you','How a four-letter code builds a person.','dna mitosis inheritance blood-types gene-to-protein mutations meiosis protein-folding pcr gel-electrophoresis crispr gene-switches stem-cells'],
['bio-body','Your body, running','Heart, nerves, sugar and defence.','heartbeat eye synapse blood-sugar immune-memory virus epidemic antibiotic-resistance nerve-impulse muscles haemoglobin'],
['evolution','Evolution','Simple rules, wild results.','natural-selection common-ancestor bacteria-growth genetic-drift animal-patterns'],
['quantum-zero','Quantum from zero','The strange rules, one at a time.','photoelectric double-slit energy-levels superposition half-life particle-in-a-box uncertainty tunnelling spin pauli-exclusion orbitals decoherence entanglement path-integral grover particle-detector'],
['relativity-zero','Einstein, step by step','Slow clocks to colliding black holes.','time-dilation length-contraction mass-energy equivalence curved-spacetime simultaneity twin-paradox gravitational-lensing black-hole gravitational-waves'],
['physics-core','Physics that explains everything else','Motion, heat and waves.','pendulum projectile collisions angular-momentum buoyancy refraction interference brownian-motion temperature entropy electromagnetic-waves magnetic-force gyroscope double-pendulum least-action phase-transition'],
['space-travel','Getting around space','Orbits, rockets and free speed.','newtons-cannon keplers-laws moon-rocket space-station mars-rover rocket-engine hohmann-transfer gravity-assist lagrange-points'],
['cosmos','Stars to the edge of everything','How we know what is out there.','moon-phases tides parallax life-of-a-star exoplanet-transit expanding-universe redshift stellar-fusion space-telescope pulsar dark-matter'],
['calculus','Calculus without fear','Slopes, areas and the number e.','pythagoras pi infinite-sum bezier-curves derivative integral number-e taylor-series complex-numbers eulers-formula'],
['chance','Chance and surprise','Your gut is bad at this. That is the fun.','birthday-paradox monty-hall bell-curve random-walk information'],
['infinity','Infinity, chaos and strange shapes','Maths that sounds made up.','hilberts-hotel koch-snowflake golden-angle mobius-strip logistic-map mandelbrot-set lorenz-attractor prime-spiral cantors-diagonal euler-characteristic curved-geometry eigenvectors tesseract riemann-zeta incompleteness'],
['computers','How computers think','Switches all the way up to secrets.','binary logic-gates circuit-board sorting pathfinding game-of-life hard-drive error-correction public-key travelling-salesman turing-machine']
].map(([id,name,blurb,t])=>({id,name,blurb,ids:t.split(' ')}));
/* topics from packs slot themselves in after the last topic of the same level or easier */
newCourses.forEach(([id,name,blurb])=>courses.push({id,name,blurb,ids:[]}));
{const lv=Object.fromEntries([...machines,...topics].map(t=>[t.id,t.lv]));auto.forEach(([id,c,l])=>{const a=courses.find(q=>q.id==c).ids;let i=a.length;while(i&&lv[a[i-1]]>l)i--;a.splice(i,0,id)})}
