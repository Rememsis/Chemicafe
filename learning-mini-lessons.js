"use strict";

/* ============================================================
   MINI LESSONS DATA
   SAFE TO EDIT: lesson titles, explanations, steps, examples, mistakes,
   key terms, and questions inside lessonContent.
   DO NOT EDIT: the lesson keys (such as "lab-safety" and "atoms"),
   the data shape, or the code after lessonContent. The app reads them.
   Keep the same structure: existing, modules, keyTerms, lesson.
   ============================================================ */
(function () {
  const lessonContent = {
    "lab-safety": {
      existing: [["prepare", "Prepare before an experiment"], ["respond", "Respond safely to hazards"]],
      modules: [
        ["chemical-labels", "Read chemical labels", "Labels communicate identity, hazards, and handling before use.", ["Check the name and hazard pictograms before handling.", "Follow label precautions and instructor directions."], "A corrosive label signals that eye and skin protection and careful handling are needed."],
        ["equipment", "Choose and inspect equipment", "Correct, intact equipment makes lab work safer and more reliable.", ["Use glassware only for its intended purpose.", "Tell the instructor about cracked or chipped equipment."], "A chipped beaker should be set aside and reported rather than used for heating."],
        ["heat-safety", "Work safely with heat", "Hot equipment can look identical to cool equipment.", ["Use tongs or heat protection as instructed.", "Point heated test tubes away from people."], "Warm a test tube with its opening angled away from everyone nearby."],
        ["waste", "Separate laboratory waste", "Different waste streams need different disposal methods.", ["Read waste-container labels before disposal.", "Ask when the correct waste route is uncertain."], "A metal-containing solution may require a designated waste bottle instead of the sink."],
        ["emergencies", "Respond to emergencies", "Quick, informed action helps protect everyone in the room.", ["Alert the instructor immediately about injury or exposure.", "Know where emergency equipment and exits are."], "For a chemical splash, notify the instructor and follow the posted eyewash or rinse procedure."]
      ]
    },
    atoms: {
      existing: [["particles", "Build an atom from particles"], ["identity", "Read atomic number and isotopes"]],
      modules: [
        ["nucleus", "Explore the atomic nucleus", "The tiny nucleus contains nearly all an atom's mass.", ["Protons and neutrons occupy the nucleus.", "Nuclear particle counts define isotope identity."], "A carbon-12 nucleus contains six protons and six neutrons."],
        ["electron-cloud", "Describe the electron cloud", "Electrons occupy regions around the nucleus rather than filling solid shells.", ["Electrons have very small mass compared with nucleons.", "Their distribution determines much chemical behavior."], "A neutral oxygen atom has eight electrons distributed around its nucleus."],
        ["isotope-mass", "Compare isotope mass", "Isotope names identify proton and neutron totals.", ["Mass number is protons plus neutrons.", "Isotopes of one element differ in neutron count."], "Carbon-14 has two more neutrons than carbon-12."],
        ["atomic-number", "Use atomic number", "Atomic number provides an unambiguous element identifier.", ["Every atom of an element has the same proton count.", "A neutral atom has equal protons and electrons."], "Any atom with 17 protons is chlorine, regardless of neutron count."],
        ["ions-vs-atoms", "Distinguish atoms from ions", "An ion has unequal proton and electron counts.", ["Electron changes create ordinary ions.", "The nucleus remains intact during chemical ion formation."], "A sodium atom becomes Na+ by losing one electron."]
      ]
    },
    ions: {
      existing: [["ion-charge", "Track electron gain and loss"], ["neutral-formulas", "Balance ionic formulas"]],
      modules: [
        ["cations", "Form positive ions", "Cations form when atoms lose negatively charged electrons.", ["A cation has fewer electrons than protons.", "Main-group metals commonly form cations."], "Magnesium loses two electrons to form Mg2+."],
        ["anions", "Form negative ions", "Anions form when atoms gain electrons.", ["Each gained electron adds one negative charge.", "Nonmetals commonly form simple anions."], "A chlorine atom gains one electron to form Cl-."],
        ["charge-counting", "Calculate ion charge", "Net charge follows from the difference between proton and electron counts.", ["Subtract electron count from proton count.", "A positive result means a cation."], "An ion with 12 protons and 10 electrons has charge +2."],
        ["polyatomic", "Keep polyatomic ions together", "Some charged groups of atoms behave as a unit in formulas.", ["Keep a polyatomic ion's internal atoms together.", "Use parentheses when more than one group is needed."], "Calcium nitrate is Ca(NO3)2 because two nitrate ions balance Ca2+."],
        ["lattice", "Understand ionic lattices", "Ionic solids arrange charged particles in repeating three-dimensional patterns.", ["Each ion is attracted to oppositely charged neighbors.", "Formula units show simplest ion ratios, not separate molecules."], "NaCl represents a one-to-one repeating ratio of sodium and chloride ions."]
      ]
    },
    "periodic-table": {
      existing: [["map", "Navigate groups and periods"], ["families", "Recognize element families"]],
      modules: [
        ["atomic-number-order", "Follow atomic-number order", "The modern table is organized by increasing proton number.", ["Moving across a period increases atomic number.", "Element symbols abbreviate unique element names."], "Argon follows chlorine because it has one more proton."],
        ["metals-nonmetals", "Locate metals and nonmetals", "A staircase region helps distinguish broad element classes.", ["Most metals lie left of the staircase.", "Many nonmetals lie to its right."], "Aluminum is a metal, while sulfur is a nonmetal."],
        ["group-patterns", "Use group patterns", "Valence-electron patterns help explain repeated chemical behavior.", ["Main-group elements in a family often share valence counts.", "Transition metals can have variable ion charges."], "Lithium and sodium commonly form ions with a +1 charge."],
        ["period-trends", "Read period trends", "Properties change in recurring ways across a row.", ["Atomic radius generally decreases across a period.", "Effective nuclear attraction helps explain this trend."], "Across Period 3, sodium atoms are larger than chlorine atoms."],
        ["reactivity-families", "Compare reactive families", "Family placement gives useful clues about electron transfer.", ["Group 1 metals readily lose one valence electron.", "Group 17 elements often gain one electron."], "Potassium and bromine can form K+ and Br- ions."]
      ]
    },
    "bohr-model": {
      existing: [["shells", "Place electrons in shells"], ["valence", "Find valence electrons"]],
      modules: [
        ["shell-capacity", "Fill simple electron shells", "Introductory shell diagrams organize electrons by energy level.", ["Fill inner shells first in the basic model.", "For the first 20 elements, use the common 2-8-8 pattern."], "A neutral silicon atom with 14 electrons is shown as 2-8-4."],
        ["valence-patterns", "Connect valence shells and groups", "Outer-shell electrons help explain main-group patterns.", ["Count only the outer occupied shell as valence electrons.", "Similar group patterns often produce similar ions."], "Fluorine's seven valence electrons help explain why it often gains one."],
        ["ion-diagrams", "Draw shell diagrams for ions", "Ion diagrams must reflect electron gain or loss.", ["Keep proton number fixed when making a simple ion.", "Adjust electron shells by the charge."], "A sodium ion has 10 electrons arranged 2-8, not 2-8-1."],
        ["energy-levels", "Understand shell energy levels", "A shell is an energy-level model, not a literal circular track.", ["Electrons occupy quantized energy states.", "Modern models describe probability distributions."], "A Bohr diagram is a useful teaching model, not a photograph of electron paths."],
        ["electron-counts", "Check electron totals", "Counting all shell entries provides a quick consistency check.", ["Sum shell populations to get total electrons.", "For neutral atoms, match this total to atomic number."], "A neutral atom with atomic number 15 has 15 electrons."]
      ]
    },
    "lewis-diagrams": {
      existing: [["count-electrons", "Count the valence electrons"], ["bonds-and-lone-pairs", "Complete structures with bonds"]],
      modules: [
        ["octets", "Apply duet and octet patterns", "Many common Lewis structures place eight electrons around second-row atoms.", ["Hydrogen follows a duet pattern.", "Boron and other compounds can be common exceptions."], "BF3 is often represented with boron having six electrons around it."],
        ["formal-charge", "Check formal charges", "Formal charge helps compare plausible Lewis structures.", ["Formal charge equals valence electrons minus assigned electrons.", "Prefer structures with small charges when other factors are comparable."], "A bonding pair is split evenly when assigning electrons for formal charge."],
        ["resonance", "Represent resonance", "Some molecules need multiple Lewis contributors to describe electron delocalization.", ["Resonance forms move electrons, not atom positions.", "The real structure is not rapidly switching between drawings."], "Carbonate has three equivalent C-O placements in resonance contributors."],
        ["polyatomic-structures", "Draw charged polyatomic ions", "Ion charge changes the total electron count in a Lewis structure.", ["Add electrons for negative charge and remove for positive charge.", "Enclose the completed structure in brackets with its charge."], "NO3- has one more valence electron than neutral N plus three O atoms."],
        ["multiple-bonds", "Use multiple bonds", "Multiple bonds can complete common valence patterns when single bonds do not.", ["A double bond represents two shared pairs.", "Check total electrons and formal charges after adding one."], "In CO2, two C=O double bonds give carbon an octet."]
      ]
    },
    bonding: {
      existing: [["bond-types", "Compare bond types"], ["polarity", "Recognize bond polarity"]],
      modules: [
        ["ionic-solids", "Model ionic solids", "Ionic compounds are extended arrays of cations and anions.", ["Formula units state simplest whole-number ratios.", "Strong electrostatic attractions give many ionic solids high melting points."], "Calcium fluoride has one Ca2+ for every two F- ions."],
        ["covalent-molecules", "Model covalent molecules", "Covalent bonding commonly connects nonmetal atoms in molecules.", ["Shared electron pairs hold bonded atoms together.", "Molecular formulas count atoms in each molecule."], "One methane molecule contains one carbon atom and four hydrogen atoms."],
        ["metallic-bonding", "Explain metallic bonding", "Delocalized valence electrons help account for characteristic metal behavior.", ["Mobile electrons support electrical conductivity.", "Layers of metal atoms can slide while bonding remains."], "Copper can conduct current because mobile electrons respond to an electric field."],
        ["electronegativity", "Compare electronegativity", "Electronegativity differences help estimate bond polarity.", ["A larger difference usually means more unequal sharing.", "Bonding is better viewed as a spectrum than a strict binary."], "The H-Cl bond is polar because chlorine attracts shared density more strongly."],
        ["intermolecular-forces", "Distinguish intermolecular forces", "Forces between molecules affect physical properties without changing covalent bonds.", ["London dispersion forces occur in all particles.", "Hydrogen bonding requires H bonded to N, O, or F and a suitable partner."], "Water molecules attract through hydrogen bonding between O-H groups and lone pairs."]
      ]
    },
    "molecular-shapes": {
      existing: [["electron-domains", "Count electron domains"], ["shape-and-polarity", "Connect shape to molecular polarity"]],
      modules: [
        ["linear-bent", "Recognize linear and bent shapes", "Two bonding domains can form linear or bent molecular shapes depending on lone pairs.", ["Two domains with no lone pairs give a linear shape.", "Lone pairs can bend a molecule with two bonded atoms."], "CO2 is linear, while H2O is bent."],
        ["trigonal", "Compare trigonal shapes", "Three bonding domains can make planar or pyramidal arrangements.", ["Three bonds and no lone pairs give trigonal planar geometry.", "Three bonds and one lone pair give trigonal pyramidal shape."], "BF3 is planar and NH3 is pyramidal."],
        ["tetrahedral", "Explore tetrahedral arrangements", "Four electron domains adopt an approximately tetrahedral arrangement.", ["Four bonds make a tetrahedral molecular shape.", "A lone pair changes the molecular shape name and bond angles."], "CH4 is tetrahedral; NH3 has tetrahedral domains but is trigonal pyramidal."],
        ["lone-pair-effects", "Account for lone-pair repulsion", "Lone pairs occupy space and often repel more strongly than bonding pairs.", ["Count lone pairs when finding electron geometry.", "Name molecular shape from atom positions only."], "The two lone pairs on water compress the H-O-H angle below the ideal tetrahedral angle."],
        ["dipole-cancellation", "Predict dipole cancellation", "Molecular polarity depends on both bond dipoles and three-dimensional shape.", ["Symmetry can cancel equal bond dipoles.", "Unequal substituents can leave a net dipole."], "BF3 is nonpolar overall because its three identical bond dipoles cancel symmetrically."]
      ]
    },
    properties: {
      existing: [["physical-chemical", "Separate physical and chemical properties"], ["matter-changes", "Classify changes in matter"]],
      modules: [
        ["measurements", "Measure physical properties", "Physical measurements characterize matter without requiring a new substance.", ["Mass and volume are extensive properties.", "Density is mass divided by volume."], "A 20 g object occupying 10 mL has a density of 2 g/mL."],
        ["states", "Compare states of matter", "Particle motion and arrangement differ among solids, liquids, and gases.", ["Solids retain shape and volume.", "Gases expand to fill their container."], "A gas sample spreads through the available container volume."],
        ["mixtures", "Separate mixtures physically", "Mixtures combine substances without changing their chemical identities.", ["Filtration can separate an insoluble solid from a liquid.", "Distillation separates substances using volatility differences."], "Filtering sand from water does not convert sand into a new substance."],
        ["chemical-evidence", "Identify evidence of reaction", "Observations can suggest that new substances have formed.", ["A precipitate may form when dissolved ions react.", "Temperature or color change alone should be interpreted in context."], "Mixing two clear solutions that produce a solid can indicate a precipitation reaction."],
        ["conservation-matter", "Track matter through change", "Ordinary physical and chemical processes conserve atoms and total mass in a closed system.", ["Chemical reactions rearrange atoms.", "A closed system helps account for mass during gas-producing changes."], "A sealed container retains gas products that might otherwise escape."]
      ]
    },
    "chemical-reactions": {
      existing: [["read-equations", "Read a chemical equation"], ["conservation", "Balance by conserving atoms"]],
      modules: [
        ["reaction-types", "Recognize reaction patterns", "Common reaction categories help organize transformations.", ["Combustion often involves a fuel reacting with oxygen.", "Precipitation reactions form an insoluble solid from solution."], "Silver ions and chloride ions can form solid silver chloride."],
        ["states-symbols", "Read state symbols", "State labels add physical-state information to equations.", ["(s), (l), (g), and (aq) mark solid, liquid, gas, and aqueous.", "State symbols do not change atom counts."], "NaCl(aq) indicates dissolved sodium chloride."],
        ["net-ionic", "Write net ionic equations", "Net ionic equations focus on species that undergo chemical change.", ["Spectator ions appear unchanged on both sides.", "Cancel identical aqueous ions after balancing charge and atoms."], "For a silver-chloride precipitate, Ag+ + Cl- -> AgCl(s) is the net ionic equation."],
        ["reaction-evidence", "Observe reaction evidence", "Visible changes can help identify chemical reactions but must be interpreted carefully.", ["Gas, precipitate, or persistent color change may signal reaction.", "A state change alone does not establish a chemical reaction."], "Bubbles from a reaction can be evidence of a gas product."],
        ["equation-reading", "Interpret coefficients and formulas", "Equation notation distinguishes particle counts from chemical identity.", ["Subscripts belong to a formula and define each substance.", "Coefficients multiply every atom in the formula."], "Three CO2 molecules contain three carbon atoms and six oxygen atoms."]
      ]
    },
    stoichiometry: {
      existing: [["the-mole", "Use the mole as a counting unit"], ["reaction-ratios", "Read mole ratios from coefficients"]],
      modules: [
        ["mass-mole", "Convert between mass and amount", "Molar mass links a measurable sample mass to moles.", ["Moles equal mass divided by molar mass.", "Use the formula's atom counts when calculating molar mass."], "One mole of CO2 has a mass of about 44.0 g."],
        ["particle-counts", "Count atoms and molecules", "The mole translates between particles and bulk samples.", ["Multiply moles by Avogadro's constant for particle count.", "A formula unit and a molecule are different kinds of entities."], "Two moles of NaCl contain two moles of formula units."],
        ["limiting-reagent", "Find the limiting reactant", "Reactant amounts determine which substance runs out first.", ["Compare available amounts using balanced ratios.", "Product yield is limited by the reactant that makes less product."], "If hydrogen runs out before nitrogen in ammonia synthesis, hydrogen limits production."],
        ["theoretical-yield", "Calculate theoretical yield", "Stoichiometric ratios predict the maximum product amount from given reactants.", ["Convert the limiting amount to moles first.", "Convert product moles to the requested unit at the end."], "A product mass is obtained from its predicted moles and molar mass."],
        ["percent-yield", "Evaluate percent yield", "Comparing actual and theoretical yield summarizes reaction efficiency.", ["Percent yield is actual yield divided by theoretical yield times 100%.", "A yield above 100% often signals wet or impure product."], "An actual yield of 8.0 g from 10.0 g theoretical is 80%."]
      ]
    },
    solutions: {
      existing: [["solution-parts", "Identify solute and solvent"], ["molarity-dilution", "Connect concentration and dilution"]],
      modules: [
        ["dissolving", "Describe dissolving", "Solvation interactions help separate and disperse solute particles.", ["Polar water can surround and stabilize many ions.", "Dissolving does not necessarily mean a chemical reaction occurred."], "When NaCl dissolves, water molecules surround Na+ and Cl- ions."],
        ["solubility", "Interpret solubility", "Solubility describes how much solute dissolves under specified conditions.", ["Temperature can affect solid solubility.", "Gas solubility in liquids often decreases as temperature rises."], "Warm soda tends to release dissolved carbon dioxide more readily."],
        ["concentration", "Calculate concentration", "Concentration compares amount of solute with a stated amount of solution.", ["Molarity uses moles per liter of solution.", "Keep volume units consistent with the chosen concentration unit."], "For 0.20 mol in 0.50 L, the molarity is 0.40 M."],
        ["dilution", "Plan a dilution", "Dilution changes concentration by increasing solution volume.", ["Solute moles remain constant during dilution.", "M1V1 = M2V2 applies when the same solute is diluted."], "Adding solvent to 25 mL of stock solution lowers its molarity."],
        ["electrolytes", "Compare electrolytes", "Dissolved ions allow a solution to carry electrical current.", ["Soluble ionic compounds often form ions in water.", "Many molecular solutes remain neutral molecules."], "A sodium chloride solution conducts because it contains mobile ions."]
      ]
    },
    "acids-bases": {
      existing: [["acid-base-models", "Compare acids and bases"], ["ph-neutralization", "Interpret pH and neutralization"]],
      modules: [
        ["conjugate-pairs", "Identify conjugate pairs", "Conjugate acid-base species differ by one proton.", ["An acid becomes its conjugate base after donating H+.", "A base becomes its conjugate acid after accepting H+."], "NH4+ and NH3 form a conjugate acid-base pair."],
        ["strong-weak", "Distinguish strong and weak acids", "Acid strength describes ionization extent, not the solution concentration.", ["Strong acids ionize extensively in water.", "Weak acids establish an equilibrium with un-ionized molecules."], "A dilute strong acid can have a lower concentration than a concentrated weak acid."],
        ["ph-scale", "Use the pH scale", "pH logarithmically represents hydrogen-ion activity in aqueous solutions.", ["Lower pH corresponds to greater hydrogen-ion activity.", "A one-unit difference represents a tenfold ratio."], "A pH 2 solution has about ten times the hydrogen-ion concentration of pH 3 at comparable conditions."],
        ["neutralization", "Model neutralization", "Acids and bases react by transferring protons and can produce water.", ["H+ and OH- combine to form H2O.", "A salt contains the remaining cation and anion."], "HCl and NaOH react overall to form NaCl and water."],
        ["buffers", "Explain buffer action", "A buffer resists large pH changes when modest acid or base is added.", ["A weak acid and its conjugate base commonly form a buffer.", "The pair consumes some added H+ or OH-."], "Acetate ions can consume added H+ to form acetic acid."]
      ]
    },
    equilibrium: {
      existing: [["dynamic-equilibrium", "Understand dynamic equilibrium"], ["le-chatelier", "Predict responses to disturbances"]],
      modules: [
        ["equilibrium-expression", "Write equilibrium expressions", "The equilibrium constant expression follows the balanced equation.", ["Product activities are placed over reactant activities.", "Stoichiometric coefficients become exponents."], "For A + 2B <=> C, Kc = [C]/([A][B]^2)."],
        ["reaction-quotient", "Compare Q with K", "The reaction quotient predicts the direction of net change.", ["Q uses current composition in the K expression.", "Compare Q and K at the same temperature."], "When Q exceeds K, net reaction proceeds toward reactants."],
        ["concentration-shifts", "Predict concentration shifts", "A system responds to a concentration change by partially consuming the added species.", ["Adding a reactant generally favors its consumption.", "Removing a product generally favors product formation."], "Adding N2 to an equilibrium mixture of N2 + 3H2 <=> 2NH3 tends to shift forward."],
        ["pressure-shifts", "Analyze pressure changes", "Gas equilibria may respond to volume changes according to gas-particle counts.", ["Compression favors fewer gas moles when counts differ.", "Equal gas-mole sides show no shift from pressure alone."], "Reducing volume favors the side with fewer gaseous stoichiometric moles."],
        ["temperature-k", "Relate temperature and K", "Temperature changes can alter the equilibrium constant.", ["Treat heat as a reactant for an endothermic forward reaction.", "Only temperature changes K for a given reaction as written."], "Heating an endothermic forward reaction increases its product-favoring tendency."]
      ]
    },
    kinetics: {
      existing: [["collision-theory", "Use collision theory"], ["activation-catalysts", "Explain activation energy and catalysts"]],
      modules: [
        ["rate-laws", "Interpret rate laws", "Experimental rate laws relate measured rate to reactant concentrations.", ["Reaction orders are determined experimentally.", "Overall order is the sum of individual exponents."], "For rate = k[A]^2[B], the overall order is three."],
        ["integrated-laws", "Use integrated rate laws", "Integrated laws connect concentration and time for a specified order.", ["A first-order reaction has a linear ln[A] versus time plot.", "Its half-life is independent of starting concentration."], "A straight ln[A] versus time graph is consistent with first-order kinetics."],
        ["mechanisms", "Connect mechanisms to rate", "A proposed mechanism is a sequence of elementary reaction steps.", ["The slow step can limit an elementary pathway's rate.", "Intermediates are formed and later consumed."], "An intermediate appears in steps but cancels from the net equation."],
        ["arrhenius", "Read the Arrhenius relationship", "The rate constant depends on temperature and activation energy.", ["A lower activation energy generally raises k at a fixed temperature.", "A plot of ln k versus 1/T has slope -Ea/R."], "A negative slope on an Arrhenius plot corresponds to positive activation energy."],
        ["catalyst-mechanism", "Compare catalyzed pathways", "Catalysts change mechanism and speed without changing overall thermodynamics.", ["A catalyst is regenerated overall.", "The catalyst does not change K or the equilibrium composition."], "An enzyme accelerates both forward and reverse reaction pathways."]
      ]
    },
    thermochemistry: {
      existing: [["heat-and-enthalpy", "Track heat and enthalpy"], ["calorimetry", "Measure heat with calorimetry"]],
      modules: [
        ["system-surroundings", "Define system and surroundings", "Energy accounting begins by drawing a boundary around a chosen system.", ["The system is the part being studied.", "Heat entering the system is positive by chemistry convention."], "In a cup calorimeter, the reacting chemicals are the system and surrounding water records heat."],
        ["calorimetry-math", "Calculate calorimetry heat", "Temperature measurements can quantify heat absorbed or released by a sample.", ["Use q = mc delta T.", "Match the specific heat units with mass and temperature units."], "For water, 100 g warming by 5 C absorbs about 2090 J using 4.18 J g^-1 C^-1."],
        ["reaction-enthalpy", "Interpret reaction enthalpy", "Enthalpy changes scale with the amount of reaction as written.", ["Reverse a reaction and the sign of delta H reverses.", "Multiply a reaction by a factor and scale delta H by that factor."], "If a reaction is reversed from delta H = -50 kJ, the reverse has delta H = +50 kJ."],
        ["bond-energies", "Estimate enthalpy from bond energies", "Bond-energy estimates compare energy to break and form bonds.", ["Breaking bonds requires energy.", "Forming bonds releases energy."], "An estimate uses bonds broken minus bonds formed."],
        ["gibbs-energy", "Relate enthalpy, entropy, and spontaneity", "Gibbs energy combines enthalpy and entropy effects at a given temperature.", ["Delta G = delta H - T delta S.", "A negative delta G indicates thermodynamic favorability under stated conditions."], "An exothermic process with a favorable entropy increase can have negative delta G."]
      ]
    }
  };

  const q = (prompt, options, correctIndex, explanation) => {
    let answerPosition = 0;
    for (let i = 0; i < prompt.length; i += 1) {
      answerPosition = (answerPosition + prompt.charCodeAt(i)) % options.length;
    }
    const choices = options.slice();
    const answer = choices.splice(correctIndex, 1)[0];
    choices.splice(answerPosition, 0, answer);
    return [prompt, choices, answerPosition, explanation];
  };
  const decodeSet = rows => rows.map(row => {
    const [prompt, a, b, c, d, index, explanation] = row.split("|").map(part => part.trim());
    return q(prompt, [a, b, c, d], Number(index), explanation);
  });
  const authoredQuestionSets = {
    thermochemistry: {
      "heat-and-enthalpy": decodeSet([
        "Endothermic system does what to heat?|absorbs it|releases it|destroys it|has no energy|0|Heat flows into system.",
        "Exothermic reaction transfers heat to:|surroundings|system only|vacuum|catalyst only|0|System releases heat outward.",
        "Sign of q for heat absorbed by system?|positive|negative|zero|undefined|0|Chemistry convention sets q positive.",
        "At constant pressure, qp equals:|delta H|delta G|Ea|mc|0|Enthalpy change is heat at constant pressure.",
        "Combustion is usually:|exothermic|endothermic|thermoneutral|nonenergetic|0|Combustion releases heat.",
        "For an exothermic process, delta H is:|negative|positive|zero|infinite|0|System loses enthalpy as heat.",
        "Heat is energy transferred because of:|temperature difference|mass difference|charge only|volume equality|0|Thermal transfer follows temperature gradient.",
        "Does heat describe energy stored in a system?|No, transfer|Yes, a state property|Only in solids|Only in gases|0|Heat is energy in transit.",
        "What is the system in a calorimetry reaction study?|chosen reacting sample|entire universe|thermometer only|room air only|0|System is the part under study.",
        "Surroundings are everything:|outside the system|inside nucleus|in reactants only|at equilibrium|0|Surroundings exchange energy with system."
      ]),
      calorimetry: decodeSet([
        "In q=mcΔT, ΔT equals:|Tf-Ti|Ti-Tf|m/c|q/m|0|Subtract initial from final.",
        "Water warms. Its q is:|positive|negative|zero|undefined|0|Temperature rise gives positive ΔT.",
        "Specific heat units may be:|J/(g C)|g/J|mol/L|J mol|0|Energy per mass per degree.",
        "How much heat for 10g water, c=4.18, ΔT=2C?|83.6J|20.9J|41.8J|8.36J|0|10 x 4.18 x 2.",
        "If a sample cools, ΔT is usually:|negative|positive|zero|infinite|0|Final temperature is lower.",
        "What instrument measures temperature change?|thermometer|balance|burette|voltmeter|0|Thermometer records T.",
        "If qwater is +500J, qreaction in insulated setup is:|-500J|+500J|0|+1000J|0|Energy lost by reaction is gained by water.",
        "Why insulate a calorimeter?|reduce heat exchange with room|raise molar mass|stop reaction|increase pressure|0|Insulation improves energy accounting.",
        "For equal mass and ΔT, higher specific heat needs:|more heat|less heat|same always|no energy|0|q is proportional to c.",
        "Why record initial and final temperatures?|calculate ΔT|find atomic number|measure mass|identify solute|0|Temperature difference enters q."
      ]),
      "system-surroundings": decodeSet([
        "System means the part:|being studied|outside boundary|of the thermometer|that is the universe|0|Choose a boundary around sample.",
        "Heat entering system has q sign:|positive|negative|zero|variable convention|0|Chemistry uses q>0 inward.",
        "In coffee-cup calorimetry, water is usually:|surroundings|reaction system|catalyst|product|0|Water records heat from reaction.",
        "System releases heat. Surroundings q is:|positive|negative|zero|same as system|0|Energy gained by surroundings.",
        "In an insulated setup, qsystem + qsurroundings equals:|0|1|infinity|temperature|0|Energy is conserved.",
        "Where is the boundary in a reaction study?|around chosen chemicals|around all space|at the nucleus|at every bond|0|System choice defines boundary.",
        "If surroundings cool, they have q:|negative|positive|zero|undefined|0|They lose heat.",
        "What exchanges across a system boundary?|energy or matter, depending setup|atomic identity|proton number|element symbol|0|Boundaries define allowed transfers.",
        "A closed system allows energy exchange but no:|matter transfer|heat transfer|work|temperature change|0|Closed system retains matter.",
        "An isolated system exchanges neither matter nor:|energy|atoms only|temperature|pressure|0|Isolation blocks both transfers."
      ]),
      "calorimetry-math": decodeSet([
        "q=mcΔT: m means:|mass|molarity|moles|meters|0|m is sample mass.",
        "For 50g water warming 1C, q≈?|209J|4.18J|50J|4180J|0|50 x 4.18 x 1.",
        "Specific heat of water is about:|4.18 J/gC|1.00|0.418|18|0|Common liquid-water value.",
        "If m=20g, c=2J/gC, ΔT=5C, q=?|200J|50J|100J|400J|0|20 times 2 times 5.",
        "A temperature drop of 4C means ΔT:|-4C|+4C|0C|4K only|0|Final minus initial is negative.",
        "Which units cancel to give joules?|g x J/(gC) x C|mol/L|g/mol|L/s|0|Mass and temperature units cancel.",
        "If q=100J and m=10g, c=2, ΔT=?|5C|20C|2C|0.5C|0|100 divided by 20.",
        "Why use mass of solution in q=mcΔT?|solution absorbs/releases heat|it sets pH|counts ions|balances atoms|0|Sample's thermal mass matters.",
        "A larger ΔT at fixed m,c means q:|larger|smaller|same|zero|0|q is proportional to ΔT.",
        "For same q and mass, higher c gives ΔT:|smaller|larger|same|negative always|0|ΔT=q/(mc)."
      ]),
      "reaction-enthalpy": decodeSet([
        "Reverse reaction sign of ΔH:|reverses|stays same|doubles|becomes zero|0|Enthalpy change changes sign.",
        "Double reaction coefficients; ΔH:|doubles|halves|unchanged|reverses|0|Enthalpy is extensive.",
        "ΔH for exothermic reaction is:|negative|positive|zero|undefined|0|Heat leaves system.",
        "What does ΔH depend on?|initial and final states|path only|catalyst amount|reaction rate|0|Enthalpy is a state function.",
        "If A->B ΔH=+40kJ, B->A has:|-40kJ|+40|+80|0|0|Reverse process changes sign.",
        "If 2 mol reaction gives -100kJ, one mol gives:|-50kJ|-100|+50|+200|0|Scale enthalpy with reaction amount.",
        "Which condition makes qp=ΔH?|constant pressure|constant volume only|zero temperature|no system|0|At constant pressure, heat equals ΔH.",
        "A positive ΔH means system:|absorbs heat|releases heat|has zero energy|cannot react|0|Endothermic sign is positive.",
        "Does catalyst change ΔH?|No|Yes|Makes it negative|Doubles it|0|Endpoints determine ΔH.",
        "Why add enthalpy changes for reaction steps?|Hess's law|collision theory|Boyle law|Raoult law|0|State-function changes add."
      ]),
      "bond-energies": decodeSet([
        "Breaking a chemical bond requires:|energy input|energy release|no energy|neutrons|0|Bond separation costs energy.",
        "Bond formation generally:|releases energy|absorbs energy|changes element|uses no electrons|0|New bonds lower potential energy.",
        "Approximate ΔH from bond energies is:|broken minus formed|formed minus broken|sum all masses|products/reactants|0|Energy to break less energy released forming.",
        "If bonds formed are stronger than broken, reaction tends to be:|exothermic|endothermic|thermoneutral|at equilibrium only|0|More energy released than absorbed.",
        "Breaking 2 mol bonds at 400kJ/mol costs:|800kJ|200|400|2|0|Multiply amount by bond energy.",
        "Bond energy is typically reported in:|kJ/mol|mol/kJ|g/L|J/C|0|Energy per mole of bonds.",
        "Are average bond energies exact for every molecule?|No, averages|Yes|Only in gases|Only for hydrogen|0|Bond energies depend on molecular environment.",
        "Reaction estimate: broken 500, formed 650 kJ/mol. ΔH?| -150kJ|+150|1150|0|0|500-650 equals -150.",
        "Which bond is generally stronger, all else equal?|triple|single|same|ionic always|0|Higher bond order strengthens bond.",
        "Why is bond-energy ΔH an estimate?|uses average bond energies|mass not known|atoms disappear|temperature unknown|0|Average values approximate specific bonds."
      ]),
      "gibbs-energy": decodeSet([
        "Gibbs relation is:|ΔG=ΔH-TΔS|ΔG=ΔH+TΔS|ΔG=mcΔT|ΔG=q/t|0|Use enthalpy minus T entropy.",
        "At stated conditions, ΔG<0 indicates:|thermodynamically favorable|impossible|equilibrium only|fast reaction|0|Negative ΔG favors forward process.",
        "Does negative ΔG mean fast reaction?|No|Yes always|Only for gases|Only with catalyst|0|Kinetics determines rate.",
        "T in ΔG=ΔH-TΔS must be:|kelvin|Celsius|Fahrenheit|any unit|0|Absolute temperature required.",
        "If ΔH<0 and ΔS>0, ΔG is:|negative at all T|positive at all T|zero always|temperature-dependent sign|0|Both terms favor spontaneity.",
        "If ΔH>0 and ΔS<0, process is favorable at:|no positive T|high T only|low T only|all temperatures|0|Both contributions make ΔG positive.",
        "If ΔH>0 and ΔS>0, high T can make ΔG:|negative|more positive|always zero|unchanged|0|TΔS can outweigh ΔH.",
        "Entropy roughly tracks:|energy dispersal/microstates|mass|reaction speed|charge|0|Entropy reflects multiplicity.",
        "At equilibrium for a reaction, ΔG is:|0|negative|positive|equal ΔH|0|No net thermodynamic driving force.",
        "A catalyst changes ΔG for reaction?|No|Yes|Makes it zero|Reverses sign|0|Catalyst does not alter state functions."
      ])
    },
    equilibrium: {
      "dynamic-equilibrium": decodeSet([
        "At equilibrium, forward and reverse rates are:|equal|zero|unequal|unknown|0|Equal rates stop net change.",
        "Are reactions still occurring at dynamic equilibrium?|Yes, both directions|No, all stop|Only forward|Only reverse|0|Equilibrium is dynamic.",
        "What happens to concentrations at equilibrium?|remain constant|become equal|become zero|change continually|0|Equal rates give constant concentrations.",
        "Must reactant and product concentrations be equal?|No|Yes|Only for gases|Only if K=1|0|Rates, not amounts, are equal.",
        "What is dynamic equilibrium established in?|closed system|open beaker always|vacuum only|solid metal|0|Closed system retains species.",
        "At equilibrium, net reaction rate is:|zero|maximum|forward rate|reverse rate only|0|Opposing rates cancel.",
        "Can equilibrium contain mostly reactant?|Yes|No|Only if rates differ|Never|0|Composition depends on K.",
        "Which observation indicates equilibrium?|steady concentration with ongoing reaction|all molecules stop|equal concentrations always|no collisions|0|Macroscopic amounts stay steady.",
        "If forward rate is 4M/s at equilibrium, reverse rate is:|4M/s|0|8M/s|2M/s|0|Rates are equal.",
        "Does catalyst change equilibrium composition?|No|Yes always|Removes products|Stops reverse reaction|0|Catalyst changes rates, not K."
      ]),
      "le-chatelier": decodeSet([
        "Add reactant to equilibrium. System tends to:|consume added reactant|make more reactant|stop|change K|0|Shift favors reactant consumption.",
        "Remove product. Equilibrium shifts toward:|products|reactants|no reaction|catalyst|0|System replaces removed product.",
        "Add catalyst to equilibrium. Position:|unchanged|shifts right|shifts left|K doubles|0|Both rates accelerate equally.",
        "Compress gas mixture. Which side is favored?|fewer gas moles|more gas moles|always products|no side ever|0|System reduces pressure by fewer moles.",
        "If both sides have equal gas moles, compression causes:|no shift|right shift|left shift|K change|0|Gas-mole counts are equal.",
        "For exothermic forward reaction, add heat shifts:|left|right|neither|to catalyst|0|Heat acts as product.",
        "Removing a reactant causes shift to:|replace reactant|consume more reactant|stop equilibrium|increase K always|0|Shift opposes its removal.",
        "Increasing pressure by adding inert gas at constant volume usually:|no shift|fewer-mole side|more-mole side|changes K|0|Reactant partial pressures remain unchanged.",
        "What does Le Chatelier predict?|response to disturbance|reaction mechanism|rate law|molar mass|0|It predicts equilibrium shifts.",
        "Which factor changes K for a given reaction?|temperature|catalyst|concentration|pressure|0|Only temperature changes equilibrium constant."
      ]),
      "equilibrium-expression": decodeSet([
        "For A+2B<=>C, Kc is:|[C]/([A][B]^2)|[A][B]/[C]|[C]^2/[A][B]|[A]/[C]|0|Coefficients become exponents.",
        "In K expression, pure solids are usually:|omitted|squared|placed numerator|treated as zero|0|Their activity is constant.",
        "For 2A<=>B, Kc uses [A] exponent:|2|1|0|1/2|0|Coefficient is the exponent.",
        "For A+B<=>2C, product term is:|[C]^2|2[C]|[C]/2|[C]|0|Exponent equals coefficient.",
        "What does K magnitude describe?|equilibrium composition tendency|reaction speed|activation energy|time to equilibrium|0|K compares products and reactants.",
        "Does K include a catalyst concentration?|No|Yes always|Only for solids|Only at high pressure|0|Catalysts are not in net expression.",
        "Reverse reaction equilibrium constant equals:|1/K|K^2|2K|K|0|Reversing inverts expression.",
        "If equation coefficients are doubled, new K is:|K^2|2K|K/2|1/K|0|All exponents double.",
        "For CaCO3(s)<=>CaO(s)+CO2(g), Kp is:|P(CO2)|1/P(CO2)|P(CaO)|zero|0|Pure solids are omitted.",
        "Kc uses which quantities in introductory expression?|equilibrium concentrations|initial masses|reaction rates|temperature only|0|Concentrations are evaluated at equilibrium."
      ]),
      "reaction-quotient": decodeSet([
        "If Q<K, net reaction proceeds toward:|products|reactants|no net direction|catalyst|0|Product formation raises Q.",
        "If Q>K, mixture shifts toward:|reactants|products|higher pressure always|catalyst|0|Reactant formation lowers Q.",
        "When Q=K, mixture is:|at equilibrium|product-free|reactant-free|necessarily equal amounts|0|Q matches equilibrium ratio.",
        "Q uses which composition?|current mixture|equilibrium only|initial mixture only|standard pressure always|0|Q is calculated from present amounts.",
        "What determines shift direction from Q and K?|their comparison|their sum|rate constant only|color|0|Compare quotient to equilibrium constant.",
        "For A<=>B, Q=[B]/[A]. If Q is small vs K:|form B|form A|no change|remove catalyst|0|Products increase quotient.",
        "Does Q change with mixture composition?|Yes|No, fixed forever|Only with catalyst|Only when K changes|0|Current concentrations set Q.",
        "Can Q be evaluated before equilibrium?|Yes|No|Only for solids|Only if K=1|0|It uses current concentrations.",
        "At Q>K, product-to-reactant ratio is:|too large|too small|equal|undefined|0|System shifts back toward reactants.",
        "What remains fixed during a Q-based shift at constant T?|K|Q|all concentrations|reaction rate|0|K depends on temperature."
      ]),
      "concentration-shifts": decodeSet([
        "Add H2 to N2+3H2<=>2NH3. Shift?|right|left|none|K decreases|0|Added reactant is consumed.",
        "Remove NH3 from that mixture. Shift?|right|left|none|K changes|0|System replaces product.",
        "Add product to equilibrium. System tends to:|consume product|make more product|stop|change temperature|0|Shift opposes addition.",
        "Remove reactant. System shifts to:|make reactant|consume more|change K|stop reactions|0|Shift opposes removal.",
        "Does changing concentration change K at fixed T?|No|Yes|Always doubles|Makes K zero|0|Only temperature changes K.",
        "Adding a reactant changes Q immediately how?|usually lowers Q|raises Q|sets Q=K|does not affect Q|0|Reactant denominator increases.",
        "For A<=>B, adding A initially makes Q=[B]/[A]:|smaller|larger|unchanged|infinite|0|Denominator grows.",
        "What direction consumes excess product?|reverse|forward|both stop|catalysis|0|Reverse reaction uses product.",
        "Removing a product initially makes Q:|smaller|larger|unchanged|equal K|0|Product numerator decreases.",
        "After concentration disturbance, equilibrium is reestablished when:|Q=K|Q=0|all concentrations equal|reactants vanish|0|New steady state satisfies Q=K."
      ]),
      "pressure-shifts": decodeSet([
        "N2+3H2<=>2NH3: compression favors:|NH3 side|reactant side|neither|catalyst side|0|Products have fewer gas moles.",
        "For H2+I2<=>2HI, pressure change shifts:|neither side|left|right|K changes|0|Two gas moles on each side.",
        "Gas equilibria respond to volume decrease as pressure:|increases|decreases|unchanged|becomes zero|0|Less volume raises pressure.",
        "Which side favored if gas moles are fewer?|that side|more-mole side|always reactants|always products|0|Shift reduces pressure impact.",
        "Does adding inert gas at constant volume shift equilibrium?|usually no|always right|always left|changes K|0|Reactive partial pressures stay constant.",
        "At constant pressure, adding inert gas may cause:|volume increase|volume decrease|K change|reaction stop|0|Volume expands to maintain pressure.",
        "For 2SO2+O2<=>2SO3, compression favors:|SO3|SO2+O2|neither|K=0|0|Two gas moles are fewer than three.",
        "Pressure effects apply most directly to:|gaseous species|pure solids|liquid water only|catalysts|0|Gas mole counts matter.",
        "If gas mole counts differ, compression shifts toward:|fewer gas molecules|more gas molecules|higher coefficient sum|reactants always|0|Fewer moles reduce pressure.",
        "Does pressure change equilibrium constant at fixed T?|No|Yes|Only if catalyst|Always doubles|0|K is temperature-dependent."
      ]),
      "temperature-k": decodeSet([
        "For endothermic forward reaction, heat is like:|reactant|product|catalyst|inert gas|0|Forward direction absorbs heat.",
        "Heating an endothermic equilibrium shifts:|forward|reverse|no shift|to solid|0|Added heat favors heat-consuming side.",
        "For exothermic forward reaction, heating shifts:|reverse|forward|neither|only catalyst|0|Heat is a product.",
        "Which disturbance changes K?|temperature|added catalyst|concentration|volume only|0|Temperature alters equilibrium energetics.",
        "Cooling exothermic forward reaction favors:|products|reactants|equal amounts|no reaction|0|Cooling removes product-like heat.",
        "If K rises with temperature, forward reaction is likely:|endothermic|exothermic|catalyzed|irreversible|0|Heating favors endothermic direction.",
        "Does a catalyst alter K?|No|Yes|Only at equilibrium|Only for gases|0|Catalysts do not change thermodynamics.",
        "For exothermic A<=>B, heat appears on which side?|products|reactants|both|neither|0|Forward reaction releases heat.",
        "Why can temperature change equilibrium composition?|K changes|Q is constant forever|atoms appear|catalyst is consumed|0|New K sets new ratio.",
        "At fixed temperature, changing concentration changes:|Q, not K|K only|both K and atom number|neither|0|Composition changes Q."
      ])
    },
    kinetics: {
      "collision-theory": decodeSet([
        "Effective collision needs sufficient energy and:|proper orientation|high mass only|catalyst always|zero speed|0|Geometry must be productive.",
        "Higher temperature increases fraction above:|activation energy|boiling point|molar mass|equilibrium constant|0|More particles exceed Ea.",
        "Why can powder react faster than a chunk?|more surface area|less mass|lower molar mass|fewer collisions|0|More exposed surface enables contact.",
        "Higher concentration often increases:|collision frequency|activation energy|particle size|K value|0|More particles occupy volume.",
        "A collision below Ea usually:|does not react|reacts faster|forms catalyst|changes isotope|0|It cannot overcome the barrier.",
        "Which change improves solid-liquid contact?|stirring|lower surface|dilution always|larger chunks|0|Stirring renews interface.",
        "Why do reactants need suitable orientation?|bonds must align|mass must vanish|temperature falls|ions must be neutral|0|Correct geometry enables rearrangement.",
        "Reaction rate measures concentration change per:|time|mass|mole|temperature|0|Rate is change over time.",
        "What happens to average kinetic energy when T rises?|increases|decreases|stays fixed|becomes activation energy|0|Temperature tracks average kinetic energy.",
        "Which is not a collision-theory factor?|atomic number change|energy|orientation|frequency|0|Reactions do not change elements."
      ]),
      "activation-catalysts": decodeSet([
        "Activation energy is the barrier to:|reaction|dissolution only|equilibrium|mass conservation|0|Reactants must overcome Ea.",
        "A catalyst provides pathway with:|lower Ea|higher product energy|changed formula|higher K|0|Alternate route lowers barrier.",
        "Is catalyst consumed overall?|No, regenerated|Yes, as product|Always limiting|Turns into solvent|0|Catalysts return after mechanism.",
        "A catalyst changes reaction rate but not:|equilibrium constant|pathway|activation energy|mechanism|0|K is unchanged at same temperature.",
        "Why does lower Ea increase rate?|more collisions can react|fewer particles move|K doubles|products weigh less|0|Larger fraction exceeds barrier.",
        "Catalyst affects forward and reverse rates:|both|forward only|reverse only|neither|0|Both pathways are accelerated.",
        "Enzymes are biological:|catalysts|reactants always|products|inhibitors only|0|Enzymes accelerate reactions.",
        "A catalyst changes reaction enthalpy?|No|Yes, always|Makes delta H zero|Reverses it|0|Initial and final states are unchanged.",
        "Which energy diagram feature decreases with catalyst?|activation barrier|product energy|reactant energy|delta H|0|Catalyst lowers pathway maximum.",
        "Does catalyst make an unfavorable reaction favorable by changing delta G?|No|Yes always|Only in cells|Only with heat|0|It changes kinetics, not thermodynamics."
      ]),
      "rate-laws": decodeSet([
        "For rate=k[A]^2, order in A is:|2|1|0|k|0|Exponent gives order.",
        "Overall order in rate=k[A]^2[B]?|3|2|1|4|0|Add exponents two and one.",
        "Reaction orders are determined:|experimentally|from balanced equation always|from molar mass|from color|0|Rate law requires data.",
        "If rate=k[A], doubling [A] makes rate:|double|quadruple|half|unchanged|0|First-order dependence is linear.",
        "If rate=k[A]^2, doubling [A] makes rate:|fourfold|double|eightfold|unchanged|0|Square concentration factor.",
        "For zero order in A, changing [A] affects rate:|not at that condition|proportionally|quadratically|inversely always|0|Exponent zero gives no dependence.",
        "Rate constant units depend on:|overall order|molar mass|color|atomic number|0|Units make rate dimensions match.",
        "Which expression is first-order in A?|k[A]|k[A]^2|k/[A]|k[A][B]^2|0|Exponent one.",
        "Do stoichiometric coefficients always equal rate-law exponents?|No|Yes|Only gases|Only catalysts|0|Only elementary steps imply direct powers.",
        "For rate=k[A][B], doubling both gives rate:|fourfold|double|eightfold|unchanged|0|Each concentration doubles."
      ]),
      "integrated-laws": decodeSet([
        "First-order plot linearizes as:|ln[A] vs time|[A]^2 vs time|1/[A] vs time|rate vs mass|0|Integrated first-order form is linear.",
        "First-order half-life depends on initial [A]?|No|Yes, directly|Square of amount|Only pressure|0|t1/2=0.693/k.",
        "First-order half-life formula?|0.693/k|k/0.693|1/k^2|[A]/k|0|Derived from exponential decay.",
        "For zero-order reaction, [A] vs time is:|linear|exponential|logarithmic only|constant always|0|[A]=[A]0-kt.",
        "Second-order plot often linear is:|1/[A] vs time|ln[A] vs time|[A] vs time|T vs time|0|Integrated second-order law.",
        "A concentration halves every 10 s. First-order half-life is:|10 s|20 s|5 s|depends on initial amount|0|Half-life interval is constant.",
        "Slope of ln[A] vs time for first order is:|-k|+k|K|1/k|0|Integrated law has slope -k.",
        "What does integrated rate law connect?|concentration and time|mass and volume|pH and pOH|heat and entropy|0|It predicts time-dependent concentration.",
        "If k increases, first-order half-life:|decreases|increases|unchanged|becomes infinite|0|t1/2 inversely depends on k.",
        "What unit does first-order k have?|s^-1|M^-1s^-1|M/s|mol/L|0|First-order rate constant is inverse time."
      ]),
      mechanisms: decodeSet([
        "A mechanism is a sequence of:|elementary steps|equilibrium constants|products only|rate units|0|It proposes molecular events.",
        "Species formed then consumed within steps is:|intermediate|catalyst always|reactant only|spectator|0|Intermediate cancels from net equation.",
        "A catalyst is consumed in one step then:|regenerated later|never appears|becomes product permanently|changes element|0|Overall catalyst is restored.",
        "Which step can control overall rate?|slow step|fastest step always|last formula|balanced sum|0|Rate-determining step limits pathway.",
        "Intermediates cancel when steps are:|added|multiplied|reversed all|heated|0|They are produced and consumed.",
        "A proposed mechanism must sum to:|overall reaction|rate law units|equilibrium only|atomic masses|0|Elementary steps reproduce net equation.",
        "Can an intermediate appear in overall equation?|Usually no|Always|Only as catalyst|Only for gases|0|It cancels from summed steps.",
        "Rate law for an elementary step follows its:|molecularity|product color|overall equation coefficient always|equilibrium constant|0|Reactants in elementary step determine rate.",
        "What is molecularity of A+B elementary collision?|bimolecular|unimolecular|termolecular|zero-order|0|Two reactant species participate.",
        "Why reject a mechanism that fails atom balance?|violates conservation|changes rate constant|has no catalyst|has high Ea|0|Steps must conserve atoms."
      ]),
      arrhenius: decodeSet([
        "Arrhenius plot is ln k versus:|1/T|T|ln T|Ea|0|Linearized relation uses inverse temperature.",
        "Slope of ln k vs 1/T equals:|-Ea/R|Ea/R|R/Ea|kT|0|Arrhenius equation gives negative slope.",
        "If Ea decreases, k at fixed T generally:|increases|decreases|unchanged|becomes zero|0|More molecules cross lower barrier.",
        "Which temperature unit is used in Arrhenius equation?|kelvin|Celsius|Fahrenheit|any zero-based scale|0|Absolute temperature is required.",
        "What is R in Arrhenius equation?|gas constant|rate|radius|reaction order|0|R is the gas constant.",
        "Raising T usually changes k how?|increases it|decreases it|sets it to zero|does not affect it|0|More particles exceed Ea.",
        "For positive Ea, Arrhenius slope is:|negative|positive|zero|infinite|0|Slope is -Ea/R.",
        "What does intercept of ln k vs 1/T relate to?|ln A|Ea|Kc|reaction order|0|Intercept is logarithm of frequency factor.",
        "A larger activation energy at same T means:|smaller k|larger k|same k|higher equilibrium K always|0|Fewer collisions exceed barrier.",
        "Why use kelvin instead of Celsius?|equation uses absolute T|Celsius is too warm|Ea has charge|rate is linear in C|0|Arrhenius form requires absolute temperature."
      ]),
      "catalyst-mechanism": decodeSet([
        "A catalyst changes which pathway property?|mechanism|overall equation|delta H|K|0|Catalyst introduces alternate steps.",
        "Catalyst lowers activation energy for:|alternate route|products only|reactants only|equilibrium constant|0|It supplies a lower-barrier pathway.",
        "After catalysis, catalyst is:|regenerated|destroyed always|product|limiting reactant|0|It is restored overall.",
        "Catalysts change equilibrium composition?|No|Yes|Always favor products|Always favor reactants|0|Both directions speed up.",
        "An enzyme binds substrate at its:|active site|nucleus|ionic lattice|membrane only|0|Active site supports catalysis.",
        "Catalyst lowers Ea but leaves overall energy change:|unchanged|positive always|zero|reversed|0|Endpoints remain the same.",
        "A catalyst can increase rate by improving:|reaction pathway|product mass|atomic number|equilibrium K|0|Lower barrier increases successful collisions.",
        "What happens to reverse reaction with catalyst?|also speeds up|stops|slows|becomes impossible|0|Catalyst accelerates both directions.",
        "Which is a catalyst in biology?|enzyme|substrate|product|buffer|0|Enzymes are biocatalysts.",
        "Does a catalyst alter thermodynamic spontaneity?|No|Yes always|Only above 100C|Only for exothermic reactions|0|Catalysts affect kinetics, not delta G."
      ])
    },
    "acids-bases": {
      "acid-base-models": decodeSet([
        "Brønsted-Lowry acid does what?|donates H+|accepts H+|donates neutron|accepts electron only|0|Acids donate protons.",
        "Brønsted-Lowry base does what?|accepts H+|donates H+|accepts neutron|releases oxygen|0|Bases accept protons.",
        "In NH3+H2O, NH3 acts as:|base|acid|oxidizer|salt|0|NH3 accepts a proton.",
        "Conjugate pairs differ by one:|proton|electron shell|neutron|oxygen atom|0|They differ by H+.",
        "Conjugate acid of NH3?|NH4+|NH2-|N2H4|OH-|0|Ammonia gains H+.",
        "Conjugate base of H2CO3?|HCO3-|CO3^2-|H3CO3+|OH-|0|One proton is lost.",
        "In HCl+H2O, proton acceptor is:|H2O|HCl|Cl-|H3O+|0|Water accepts H+.",
        "Lewis acid accepts an:|electron pair|proton only|neutron|oxygen atom|0|Lewis acids accept electron pairs.",
        "Which is an Arrhenius base in water?|NaOH|HCl|CO2|CH4|0|NaOH increases OH-.",
        "Which species is amphiprotic?|HCO3-|Na+|Cl-|CH4|0|Bicarbonate can donate or accept H+."
      ]),
      "ph-neutralization": decodeSet([
        "At 25C, pH 3 is:|acidic|basic|neutral|undefined|0|Below seven is acidic.",
        "At 25C, neutral pH is:|7|0|14|1|0|Neutral water has pH seven.",
        "One pH unit lower means [H+] is:|tenfold greater|tenfold smaller|twice as large|unchanged|0|pH is logarithmic.",
        "pH of 1e-4 M H+ approximately?|4|10| -4|7|0|pH=-log[H+].",
        "At 25C, pH+pOH equals:|14|7|1|0|0|Kw gives sum 14.",
        "Strong acid plus strong base forms:|water and salt|oxygen|only gas|two acids|0|Neutralization forms water and salt.",
        "Net neutralization ionic equation?|H+ + OH- -> H2O|Na+ + Cl-|H2 -> 2H+|OH- -> O2|0|Protons and hydroxide make water.",
        "A solution of pH 11 is:|basic|acidic|neutral|always concentrated acid|0|Above seven is basic.",
        "If pH changes from 5 to 3, [H+] changes by:|100 times higher|2 times higher|100 times lower|unchanged|0|Two units means factor 100.",
        "What remains after HCl+NaOH neutralization?|NaCl in water|H2 and Cl2|only acid|metal sodium|0|Salt and water are products."
      ]),
      "conjugate-pairs": decodeSet([
        "Conjugate base of NH4+?|NH3|NH2-|H3O+|N2|0|Loss of H+ gives ammonia.",
        "Conjugate acid of OH-?|H2O|O2-|H3O+|H2|0|OH- accepts H+.",
        "In HF+H2O, conjugate base of HF?|F-|HF2-|H2F+|OH-|0|HF donates a proton.",
        "H2PO4- donates H+. Product?|HPO4^2-|H3PO4|PO4^3-|OH-|0|One H+ loss lowers charge.",
        "A base accepting H+ becomes its:|conjugate acid|conjugate base|oxidized form|salt always|0|Added proton forms conjugate acid.",
        "Which pair differs by one H+?|H2CO3/HCO3-|H2O/O2|Na+/Cl-|NH3/N2|0|They differ by one proton.",
        "In NH3+H2O->NH4++OH-, conjugate acid of NH3?|NH4+|OH-|H2O|N2|0|NH3 gains a proton.",
        "Acid loses H+ and its charge becomes:|one unit more negative|more positive|unchanged always|zero always|0|Removing positive H+ lowers charge.",
        "Conjugate base of HSO4-?|SO4^2-|H2SO4|S2-|OH-|0|Loss of H+ gives sulfate.",
        "Can a conjugate pair differ by two protons?|No, one|Yes, any number|Only in strong acids|Only at pH 7|0|Definition is one proton."
      ]),
      "strong-weak": decodeSet([
        "Strong acid ionizes in water:|extensively|slightly|not at all|only when frozen|0|Most molecules donate protons.",
        "Weak acid solution contains appreciable:|un-ionized acid|only ions|no acid|metal atoms|0|Ionization is partial.",
        "Does strong mean concentrated?|No|Yes always|Only for bases|Only at pH 7|0|Strength is ionization extent.",
        "Which is a strong acid?|HCl|CH3COOH|H2CO3|HF|0|HCl ionizes essentially completely.",
        "Which is commonly weak acid?|acetic acid|HCl|HNO3|HBr|0|Acetic acid partially ionizes.",
        "A dilute strong acid can have:|low concentration|necessarily high concentration|no ions|high pH always|0|Dilution concerns amount per volume.",
        "Ka is larger for an acid that is:|more ionized|less ionized|more dilute only|neutral|0|Larger Ka indicates stronger acid.",
        "What is conjugate base of a strong acid usually like?|very weak base|strong base|neutral atom|oxidizer always|0|Strong acids have weak conjugate bases.",
        "A weak acid establishes:|ionization equilibrium|complete decomposition|nuclear decay|metallic bonding|0|Forward and reverse ionization balance.",
        "Which determines acid strength?|extent of ionization|solution volume alone|color|mass of container|0|Strength is equilibrium ionization."
      ]),
      "ph-scale": decodeSet([
        "pH is defined approximately as negative log of:|H+ activity|OH- mass|acid volume|molar mass|0|pH=-log aH+.",
        "Which has greater [H+], pH 2 or pH 4?|pH 2|pH 4|equal|cannot compare|0|Lower pH means more H+.",
        "Difference between pH 6 and 7 is [H+] factor:|10|1|2|1000|0|One pH unit is tenfold.",
        "pH 1 solution vs pH 3 has [H+] ratio:|100:1|10:1|1:100|2:1|0|Two units give factor 100.",
        "At 25C, pOH of pH 9 is:|5|9|14|7|0|14 minus 9 equals 5.",
        "A pH change from 8 to 6 means acidity:|increases|decreases|unchanged|vanishes|0|[H+] rises hundredfold.",
        "What is pH of neutral water at 25C?|7|0|1|14|0|Neutral point is seven.",
        "Which solution is most acidic?|pH 2|pH 5|pH 7|pH 9|0|Lowest pH is most acidic.",
        "If [H+]=1e-3 M, pH is:|3| -3|11|7|0|Negative log gives 3.",
        "Is pH scale linear in concentration?|No, logarithmic|Yes|It measures mass|It is arbitrary color|0|Each unit is tenfold."
      ]),
      neutralization: decodeSet([
        "HNO3 + KOH forms water and:|KNO3|K2O|NH3|H2|0|Remaining ions form potassium nitrate.",
        "Moles H+ needed to neutralize 1 mol OH-?|1|2|0.5|0|0|They react in 1:1 ratio.",
        "What is the net ionic product of H+ and OH-?|H2O|H2|O2|H3O2|0|Proton and hydroxide form water.",
        "In H2SO4 neutralization, full acid can donate how many H+?|2|1|4|0|0|Sulfuric acid is diprotic.",
        "At equivalence for strong acid/base, moles H+ and OH- are:|stoichiometrically matched|always 1g each|both zero initially|unrelated|0|Acid-base equivalents balance.",
        "What remains from NaOH and HCl besides water?|NaCl|Na metal|Cl2 gas|O2|0|Na+ and Cl- form salt.",
        "Neutralization is fundamentally proton transfer between:|acid and base|two metals|two salts|two noble gases|0|Base accepts acid's proton.",
        "If 25mL 0.1M HCl neutralizes NaOH, moles HCl?|0.0025mol|0.25|2.5|0.025|0|0.025L times 0.1M.",
        "Which indicator property changes near endpoint?|color|atomic number|mass|density of flask|0|Indicator changes color with pH.",
        "Why balance neutralization equation?|conserve atoms and charge|make pH 7 always|remove salt|change strength|0|Stoichiometry must be conserved."
      ]),
      buffers: decodeSet([
        "A buffer resists large changes in:|pH|mass|temperature always|volume|0|Buffer components consume added acid/base.",
        "A common buffer contains weak acid and its:|conjugate base|strong acid|metal|oxidizer|0|Conjugate pair handles additions.",
        "Added H+ is consumed by buffer:|base component|weak acid only|solvent alone|indicator|0|Conjugate base accepts H+.",
        "Added OH- is consumed by buffer:|weak acid component|conjugate base only|salt crystal|gas|0|Weak acid donates H+ to OH-.",
        "Which pair can buffer near acetic acid pKa?|CH3COOH/CH3COO-|HCl/Cl2|NaOH/Na|H2/O2|0|Weak acid and conjugate base pair.",
        "Buffer capacity is greatest when components are:|substantial and comparable|absent|only strong acid|all water|0|Both forms must be available.",
        "At pH near pKa, acid and conjugate base are:|similar amounts|one absent|fully destroyed|unrelated|0|Henderson-Hasselbalch gives ratio near one.",
        "Why does a buffer not prevent every pH change?|finite capacity|it lacks ions|pH is not real|it evaporates|0|Large additions exhaust components.",
        "What does conjugate base do to added acid?|accepts H+|donates H+|releases oxygen|forms metal|0|It consumes protons.",
        "Which is not a buffer pair?|HCl/NaOH|NH4+/NH3|HF/F-|CH3COOH/CH3COO-|0|Strong acid/base do not form weak conjugate buffer."
      ])
    },
    solutions: {
      "solution-parts": decodeSet([
        "In salt water, salt is the:|solute|solvent|container|precipitate|0|Salt is dissolved.",
        "In sugar water, water is the:|solvent|solute|crystal|mixture only|0|Water does the dissolving.",
        "A solution is a:|homogeneous mixture|pure element|heterogeneous solid|single atom|0|Its composition is uniform.",
        "Which is a solute in air?|oxygen|container|room|pressure|0|Oxygen mixes uniformly with nitrogen.",
        "In brass, which term describes copper and zinc together?|solid solution|aqueous solvent|precipitate|pure compound|0|Brass is a homogeneous alloy.",
        "The solvent is usually the component that:|dissolves solute|is always solid|has less mass|forms ions only|0|It is the dissolving medium.",
        "Can a solution contain multiple solutes?|Yes|No|Only two liquids|Only gases|0|Many solutes can dissolve together.",
        "Which is an aqueous solution?|NaCl dissolved in water|dry NaCl crystal|pure water ice|sand in oil|0|Water is the solvent.",
        "A solution's dispersed component is the:|solute|solvent|vessel|filter|0|Solute is what dissolves.",
        "Which mixture is homogeneous?|salt water|sand and water|oil and water|granite|0|Salt solution is uniform."
      ]),
      "molarity-dilution": decodeSet([
        "Molarity equals moles divided by:|liters solution|grams solute|moles solvent|temperature|0|M=n/V.",
        "0.2 mol in 0.5 L gives:|0.4 M|0.1 M|2.5 M|0.7 M|0|Divide amount by volume.",
        "During dilution, solute moles usually:|stay constant|double|halve|become zero|0|Only solvent is added.",
        "If volume doubles at fixed moles, molarity:|halves|doubles|stays same|quadruples|0|Concentration is inversely proportional to volume.",
        "Which relation describes dilution?|M1V1=M2V2|PV=nRT|q=mcT|pH+pOH=7|0|Moles remain constant.",
        "What volume is used for molarity?|final solution volume|solvent before dissolving|container capacity|solute volume only|0|Use total solution volume.",
        "To make a solution less concentrated, add:|solvent|more solute|precipitate|indicator only|0|Added solvent dilutes.",
        "Dilute 50mL to 100mL. New concentration is:|half initial|double|same|zero|0|Volume doubles, M halves.",
        "What must be consistent in M1V1=M2V2?|volume units|color|temperature scale only|mass units|0|Use matching volume units.",
        "A 2M stock is diluted 4-fold. Final molarity?|0.5M|8M|2M|4M|0|Divide stock concentration by four."
      ]),
      dissolving: decodeSet([
        "Water molecules around dissolved Na+ orient their:|oxygen ends inward|hydrogen ends inward|nuclei outward|bonds away|0|Oxygen has partial negative charge.",
        "When NaCl dissolves, it separates into:|Na+ and Cl-|Na and Cl atoms|NaCl molecules only|protons and neutrons|0|Ions become hydrated.",
        "Does dissolving always make a new substance?|No|Yes|Only in water|Only for solids|0|Often physical dispersion occurs.",
        "What interaction helps water dissolve ions?|ion-dipole attraction|metallic bonding|nuclear force|gravity only|0|Polar water stabilizes ions.",
        "What surrounds a dissolved ion in water?|hydration shell|covalent nucleus|gas bubble|metal lattice|0|Water molecules solvate ions.",
        "A molecular solute may dissolve as:|intact molecules|always ions|protons only|metal atoms|0|Sugar molecules remain intact.",
        "Why does polar water dissolve many ionic substances?|partial charges attract ions|water is nonpolar|it transfers protons always|it has no bonds|0|Ion-dipole forces stabilize particles.",
        "Dissolving sugar changes its:|distribution|element identity|proton number|formula|0|Molecules disperse in solvent.",
        "What is solvation?|solvent surrounding solute particles|solute evaporating|ions becoming atoms|solid freezing|0|Solvent molecules stabilize solute.",
        "When salt dissolves, total charge remains:|balanced|positive|negative|unknown|0|Both cations and anions enter solution."
      ]),
      solubility: decodeSet([
        "Solubility is the amount dissolved at stated:|conditions|mass only|pH always|pressure zero|0|Temperature and pressure matter.",
        "Heating usually changes solid solubility how?|often increases, not universally|always decreases|never changes|makes all solids gases|0|Many solids dissolve more when warmer.",
        "Gas solubility in water often decreases as:|temperature rises|pressure rises|gas amount falls|water freezes|0|Warm liquids retain less gas.",
        "What does saturated solution contain?|maximum dissolved solute at equilibrium|no solute|only precipitate|unlimited solute|0|It is at solubility limit.",
        "What happens when excess solid remains in saturated solution?|dynamic dissolution equilibrium|all solid disappears instantly|solution is unsaturated|water becomes gas|0|Dissolution and crystallization balance.",
        "Increasing gas pressure above liquid generally:|increases gas solubility|decreases it|has no effect ever|changes gas identity|0|Higher pressure favors dissolved gas.",
        "Which factor can alter solubility?|temperature|container color|stirring speed always|particle name|0|Solubility depends on conditions.",
        "Does stirring necessarily raise equilibrium solubility?|No, mainly speeds dissolving|Yes, doubles it|It removes solvent|Always makes saturation impossible|0|Stirring affects rate, not limit.",
        "Warm soda loses CO2 faster because gas solubility:|falls with temperature|rises with temperature|is fixed|depends on salt only|0|Warm water retains less CO2.",
        "A solution below its solubility limit is:|unsaturated|saturated|supersaturated always|pure solvent|0|More solute can still dissolve."
      ]),
      concentration: decodeSet([
        "Molarity unit is:|mol/L|g/mol|L/mol2|mol x L|0|Amount per liter.",
        "0.3 mol in 0.6L is:|0.5M|0.18M|2M|0.9M|0|Divide n by V.",
        "What is concentration?|solute amount per mixture volume|container mass|temperature change|particle speed|0|It measures composition.",
        "If 1mol solute occupies 2L solution, M is:|0.5M|2M|1M|0.2M|0|1 divided by 2.",
        "Convert 250mL to liters:|0.250L|2.50L|25L|0.025L|0|Divide milliliters by 1000.",
        "A 0.2M solution contains per liter:|0.2mol solute|2mol|0.02mol|20mol|0|M gives mol per liter.",
        "If the same moles occupy smaller volume, M:|increases|decreases|stays fixed|becomes zero|0|Concentration rises.",
        "Which volume belongs in molarity?|solution volume|solvent volume alone|solute volume|bottle capacity|0|M uses final solution volume.",
        "Moles in 0.5L of 2M solution?|1mol|4mol|0.25mol|2.5mol|0|n=MV.",
        "What should be done before M calculation with mL?|convert to liters|multiply by 100|ignore volume|convert to grams|0|Molarity uses liters."
      ]),
      dilution: decodeSet([
        "Dilution changes concentration by adding:|solvent|solute|catalyst|precipitate|0|More solvent lowers concentration.",
        "Which quantity stays constant during simple dilution?|solute moles|volume|molarity|solvent moles|0|No solute is added or removed.",
        "How much 2M stock is needed for 100mL of 0.5M?|25mL|50mL|10mL|75mL|0|M1V1=M2V2 gives 25mL.",
        "After adding water, what happens to solute particle number?|unchanged|doubles|halves|zero|0|Only solvent amount increases.",
        "A 1M solution volume expands from 1L to 2L. New M?|0.5M|2M|1M|0.25M|0|Same moles in double volume.",
        "What is the final step when preparing a volumetric dilution?|fill to calibration mark|add extra stock|evaporate solvent|weigh flask only|0|Final volume sets concentration.",
        "Why mix after dilution?|make concentration uniform|increase moles|change solute identity|alter molar mass|0|Mixing homogenizes solution.",
        "If M halves and solute moles fixed, volume:|doubles|halves|unchanged|quadruples|0|M=n/V.",
        "Which is the correct dilution relation?|M1V1=M2V2|M1+V1=M2|M/V constant|M1V2=M2|0|Solute amount is conserved.",
        "Can dilution change the number of solute moles?|Not if none is added or lost|Always doubles|Always halves|Only with heat|0|Dilution adds solvent only."
      ]),
      electrolytes: decodeSet([
        "What carries current in NaCl(aq)?|mobile ions|neutral molecules only|protons in nuclei|water molecules alone|0|Dissolved ions move.",
        "A strong electrolyte in water:|dissociates extensively|stays all molecules|does not dissolve|forms metal|0|It produces many ions.",
        "Sugar solution conducts poorly because sugar:|remains neutral molecules|forms Na+|is metal|has free electrons|0|No mobile ions are produced.",
        "Which solution conducts best?|NaCl(aq)|sugar(aq)|ethanol(aq)|pure water|0|NaCl supplies mobile ions.",
        "What happens to ionic solid on dissolving?|ions separate and hydrate|ions disappear|atoms fuse|electrons become protons|0|Water stabilizes separated ions.",
        "A nonelectrolyte solution contains mainly:|neutral solute particles|mobile ions|metal electrons|precipitates only|0|Nonelectrolytes do not ionize substantially.",
        "Why can molten salt conduct?|ions are mobile|lattice fixed|no charges|covalent bonds form|0|Liquid ions carry charge.",
        "Which is a weak electrolyte example?|weak acid solution|solid sugar|copper wire|pure oil|0|Weak acids partially ionize.",
        "What does a conductivity tester detect?|mobile charge carriers|density|pH only|temperature|0|Current requires charge movement.",
        "Do all dissolved substances form ions?|No|Yes|Only solids|Only acids|0|Molecular nonelectrolytes stay neutral."
      ])
    },
    stoichiometry: {
      "the-mole": decodeSet([
        "One mole contains how many entities?|6.022e23|3.00e8|1.66e-24|12|0|Avogadro's constant defines a mole.",
        "What does a mole count?|specified particles|grams only|liters always|temperature|0|A mole is a counting unit.",
        "Unit for molar mass?|g/mol|mol/g|g/L|L/mol2|0|Mass per mole.",
        "How many atoms in one mole of He?|6.022e23|1|4|12|0|One mole of atoms has Avogadro's number.",
        "Molar mass of H2O approximately?|18 g/mol|16|2|20|0|Two H and one O total about 18.",
        "Which is a specified entity for NaCl?|formula unit|molecule only|proton|electron cloud|0|Ionic solids use formula units.",
        "How many moles are in 36 g H2O?|2|1|0.5|18|0|36 divided by 18 equals 2.",
        "What links grams and amount in moles?|molar mass|density alone|pH|atomic number|0|Use grams per mole.",
        "Avogadro's constant has units:|entities/mol|g/mol|L/s|mol/L|0|It counts entities per mole.",
        "0.5 mol contains how many particles?|3.011e23|6.022e23|1.204e24|0.5|0|Half Avogadro's number."
      ]),
      "reaction-ratios": decodeSet([
        "In N2+3H2->2NH3, H2:NH3 ratio?|3:2|1:2|2:3|3:1|0|Coefficients give 3 to 2.",
        "From 2H2+O2->2H2O, 1 mol O2 makes:|2 mol H2O|1|3|4|0|Ratio is one to two.",
        "Where do stoichiometric ratios come from?|balanced coefficients|subscripts only|molar masses|states|0|Coefficients describe mole proportions.",
        "For 2KClO3->2KCl+3O2, ratio KClO3:O2?|2:3|3:2|1:1|2:1|0|Use coefficients directly.",
        "In CH4+2O2->CO2+2H2O, O2:CO2?|2:1|1:2|2:2|1:1|0|Two oxygen to one carbon dioxide.",
        "Can an equation subscript be used as mole ratio?|No|Yes, always|Only for gases|Only if balanced|0|Use coefficients, not subscripts.",
        "From N2+3H2->2NH3, 6 mol H2 yields theoretical:|4 mol NH3|2|6|9|0|Scale ratio by two.",
        "How many mol O2 react with 4 mol H2?|2|4|1|8|0|H2:O2 is 2:1.",
        "What should be balanced before ratio conversion?|equation|units only|temperature|molar masses|0|Balanced coefficients conserve atoms.",
        "A coefficient ratio connects amounts of:|different substances|atoms to charge only|temperatures|densities|0|It converts moles between species."
      ]),
      "mass-mole": decodeSet([
        "Moles in 11 g CO2 (44 g/mol)?|0.25|4|44|2|0|11 divided by 44.",
        "Mass of 2 mol NaCl (58.5 g/mol)?|117 g|29.25|60|58.5|0|Multiply molar mass by amount.",
        "Molar mass of O2?|32 g/mol|16|8|64|0|Two oxygen atoms contribute 16 each.",
        "Moles in 24 g Mg (24 g/mol)?|1|24|0.1|2|0|Mass equals one molar mass.",
        "To find moles from mass, use:|mass/molar mass|mass x molar mass|molar mass/mass|mass+mass|0|Divide grams by g/mol.",
        "Mass of 0.5 mol CO2?|22 g|44|11|88|0|Half of 44 g.",
        "Molar mass of CaCO3 approximately?|100 g/mol|40|60|120|0|40+12+48 equals 100.",
        "How many grams in 3 mol H2 (2 g/mol)?|6 g|1.5|5|9|0|Multiply 3 by 2.",
        "What is needed besides sample mass to compute moles?|molar mass|pH|pressure always|color|0|Molar mass is conversion factor.",
        "If sample mass doubles at fixed substance, moles:|double|halve|unchanged|become zero|0|Amount is proportional to mass."
      ]),
      "particle-counts": decodeSet([
        "Particles in 2 mol atoms?|1.204e24|6.022e23|3.011e23|2|0|Multiply moles by Avogadro's number.",
        "Moles in 6.022e23 molecules?|1|2|0.5|6.022e23|0|That is one mole.",
        "One mole of CO2 molecules contains how many O atoms in moles?|2 mol|1|3|0.5|0|Two O atoms per molecule.",
        "Entities in 0.25 mol formula units?|1.51e23|6.02e23|2.41e24|0.25|0|Quarter Avogadro's number.",
        "How many atoms in one molecule of H2O?|3|2|1|4|0|Two hydrogen and one oxygen.",
        "Moles of atoms in 2 mol He?|2|1|4|6.022e23|0|He particles are individual atoms.",
        "In 1 mol CH4, moles of H atoms?|4|1|5|2|0|Four H atoms per molecule.",
        "A formula unit differs from molecule because:|ionic solid represented as ratio|it has no atoms|it is a gas|it contains one electron|0|Ionic compounds are lattices.",
        "How many O atoms in 3 molecules O2?|6|3|2|9|0|Each molecule has two oxygen atoms.",
        "To convert particles to moles, divide by:|Avogadro constant|molar mass|density|coefficient sum|0|Use entities per mole."
      ]),
      "limiting-reagent": decodeSet([
        "Limiting reactant determines maximum:|product amount|temperature|molar mass|reaction formula|0|It is consumed first.",
        "Why compare reactants using mole ratios?|find which runs out|find color|calculate pH|change equation|0|Amounts must match stoichiometric proportions.",
        "If 2A+B-> products, 4 mol A needs B:|2 mol|4|1|8|0|A:B ratio is 2:1.",
        "For N2+3H2, 1 mol N2 and 2 mol H2:|H2 limits|N2 limits|neither limits|NH3 limits|0|Three H2 are needed per N2.",
        "Excess reactant is:|left after limiting reagent used|consumed first|the catalyst|the product|0|It remains after reaction stops.",
        "How many mol NH3 from 1 mol N2 and 3 mol H2?|2|1|3|4|0|Balanced ratio yields two.",
        "A limiting reactant is identified by comparing:|possible product from each|mass alone|color intensity|molar masses only|0|Smallest product amount controls.",
        "If stoichiometric mixture has exact ratio, leftover reactant:|none|all|one mole always|catalyst only|0|Both reactants are consumed together.",
        "Why not choose limiting reagent by lowest grams?|molar masses differ|grams are always equal|products weigh less|equation invalid|0|Compare moles and ratios.",
        "Once limiting reactant is exhausted, net product formation:|stops|doubles|continues without reactants|reverses always|0|Required reactant is unavailable."
      ]),
      "theoretical-yield": decodeSet([
        "Theoretical yield is the:|maximum predicted product|measured product only|reactant mass|reaction rate|0|It assumes complete ideal conversion.",
        "Which reactant sets theoretical yield?|limiting reactant|excess reactant|catalyst|solvent|0|Limiting reactant caps product.",
        "First step in mass-to-product stoichiometry?|convert given mass to moles|weigh product|change subscripts|round coefficients|0|Use molar mass first.",
        "After finding product moles, convert to grams using:|product molar mass|reactant volume|pH|temperature|0|Multiply by product g/mol.",
        "If 2 mol H2 reacts fully, maximum H2O from 2H2+O2?|2 mol|1|3|4|0|H2 and H2O ratio is 1:1.",
        "Does theoretical yield include lab losses?|No|Yes|Only evaporation|Only catalyst loss|0|It is ideal stoichiometric prediction.",
        "What equation sets product moles from reactant moles?|balanced ratio|density equation|pH relation|calorimetry|0|Use coefficients as conversion factors.",
        "If limiting reagent is 0.5 mol and ratio product 2:1, product is:|1 mol|0.25|0.5|2|0|Multiply by two.",
        "Why keep units through stoichiometry?|check conversions|change reaction|avoid balancing|remove limiting reagent|0|Units expose conversion errors.",
        "Can theoretical yield exceed actual yield?|Yes|No|Only for gases|Never|0|Real reactions have losses."
      ]),
      "percent-yield": decodeSet([
        "Percent yield formula?|actual/theoretical x100|theoretical/actual x100|actual+theoretical|mass/moles|0|Compare collected to maximum.",
        "Actual 8g, theoretical 10g. Yield?|80%|125%|20%|8%|0|8 divided by 10 times 100.",
        "Actual yield is:|collected product|maximum predicted|starting reactant|catalyst mass|0|It is measured experimentally.",
        "Theoretical yield is 25g, actual 20g. Percent?|80%|125%|5%|45%|0|20/25 equals 0.80.",
        "A reported yield above 100% may indicate:|wet or impure product|perfect conversion|no product|wrong atomic number|0|Contamination inflates measured mass.",
        "Why is actual yield often lower?|side reactions or losses|atoms vanish|molar mass changes|equation coefficients disappear|0|Practical processes are imperfect.",
        "If actual equals theoretical, yield is:|100%|0%|50%|200%|0|Ratio is one.",
        "Actual 12g from theoretical 15g gives:|80%|75%|125%|3%|0|12/15 is 0.8.",
        "Which value belongs in denominator?|theoretical yield|actual yield|reactant volume|molarity|0|Percent yield divides by theoretical.",
        "Can yield be zero if no product is collected?|Yes|No, always 100%|Only with catalyst|Never|0|Actual amount can be zero."
      ])
    },
    "chemical-reactions": {
      "read-equations": decodeSet([
        "In 2H2 + O2 -> 2H2O, reactants are:|H2 and O2|H2O only|2H2O|oxygen atoms|0|Reactants are left of arrow.",
        "Which side lists products?|right|left|above arrow|below equation|0|Arrow points toward products.",
        "What does -> mean?|forms products|is equal mass|is reversible always|is dissolved|0|It indicates reaction direction.",
        "In an equation, where is a catalyst often written?|above arrow|as coefficient only|in product formula|before all reactants|0|Conditions can be written over arrow.",
        "What does (g) mark?|gas|aqueous|solid|catalyst|0|State symbol means gas.",
        "What does (aq) indicate?|dissolved in water|solid|pure liquid|gas mixture|0|Aqueous means water solution.",
        "In CaCO3 -> CaO + CO2, product count?|two substances|one reactant|three elements|zero|0|CaO and CO2 form.",
        "A coefficient applies to:|whole formula after it|last subscript only|element symbol only|arrow|0|It multiplies every atom in formula.",
        "Which is a reactant in Zn + 2HCl -> ZnCl2 + H2?|HCl|ZnCl2|H2|both products|0|HCl is on left.",
        "Why include state symbols?|show physical states|show atomic number|change formula|mark charge only|0|They add phase information."
      ]),
      conservation: decodeSet([
        "When balancing, what can change?|coefficients|subscripts|element symbols|atom identities|0|Coefficients adjust molecule counts.",
        "How many O atoms in 3CO2?|6|3|2|9|0|Three molecules contain six oxygen atoms.",
        "Balance H2 + O2 -> H2O: coefficient for H2?|2|1|3|4|0|2H2 balances four H atoms.",
        "Why balance each element separately?|conserve each atom type|equalize molecule shapes|match charges only|set temperature|0|Each element's count is conserved.",
        "In 2Al + 3Cl2 -> 2AlCl3, chlorine atoms each side?|6|3|2|5|0|Three Cl2 and two AlCl3 each contain six.",
        "What should never be changed to balance?|formula subscripts|coefficients|state symbols|reaction conditions|0|Subscripts alter compound identity.",
        "How many H atoms in 2(NH4)2SO4?|16|8|4|12|0|Each formula has eight H; times two.",
        "Why is H2 + O2 -> H2O unbalanced?|oxygen counts differ|hydrogen symbols differ|products lack atoms|arrow is wrong|0|Left has two O, right one.",
        "What is the smallest coefficient set for N2 + H2 -> NH3?|1,3,2|1,1,1|2,3,1|1,2,2|0|N2 + 3H2 -> 2NH3.",
        "Balanced equation has same number of each:|element atom|molecule only|coefficient|phase|0|Atom counts match."
      ]),
      "reaction-types": decodeSet([
        "A + B -> AB is a:|synthesis|decomposition|combustion|single replacement|0|Two reactants combine.",
        "AB -> A + B is:|decomposition|synthesis|neutralization|combustion|0|One compound breaks apart.",
        "Hydrocarbon plus O2 commonly yields:|CO2 and H2O|NaCl and H2|metal and oxygen|NH3 only|0|Complete combustion makes carbon dioxide and water.",
        "Ag+ + Cl- -> AgCl(s) is:|precipitation|combustion|decomposition|acid ionization|0|An insoluble solid forms.",
        "Zn + Cu2+ -> Zn2+ + Cu illustrates:|single replacement|synthesis|decomposition|combustion|0|Zinc displaces copper.",
        "Acid plus base commonly gives:|salt and water|oxygen and metal|only hydrogen|two acids|0|Neutralization forms water and salt.",
        "What type is 2H2 + O2 -> 2H2O?|synthesis|decomposition|double replacement|combustion of hydrocarbon|0|Reactants combine to one compound.",
        "Two aqueous salts form solid BaSO4. Reaction class?|precipitation|combustion|decomposition|synthesis only|0|Solid product precipitates.",
        "Which reaction pattern swaps ions between compounds?|double replacement|synthesis|decomposition|combustion|0|Cations exchange anions.",
        "Which is a redox displacement?|Fe + Cu2+ -> Fe2+ + Cu|H2O -> H2O(l)|NaCl dissolves|ice melts|0|Electrons transfer between species."
      ]),
      "states-symbols": decodeSet([
        "Symbol (s) means:|solid|solution|gas|liquid|0|s denotes solid.",
        "Which symbol means liquid?|l|aq|g|s|0|l marks liquid.",
        "What state is NaCl(aq)?|aqueous solution|solid crystal|pure liquid|gas|0|It is dissolved in water.",
        "Does a state symbol alter atom count?|No|Yes, doubles it|Only for gases|Only for solids|0|Phase labels do not change formula.",
        "What does an upward arrow often indicate?|gas released|precipitate|heat absorbed|catalyst|0|It can mark evolved gas.",
        "What does (l) represent in H2O(l)?|liquid water|water vapor|ice|aqueous ion|0|l denotes liquid phase.",
        "Which is an aqueous species?|CuSO4(aq)|CuSO4(s)|CuSO4(g)|CuSO4(l) pure|0|Aq means dissolved in water.",
        "State symbols are useful for describing:|phase during reaction|atomic mass|bond angle|electron count|0|They identify physical states.",
        "What phase is CO2(g)?|gas|liquid|solid|aqueous|0|g indicates gas.",
        "What does (s) after AgCl show?|solid precipitate|dissolved ion|gas|liquid|0|AgCl is solid."
      ]),
      "net-ionic": decodeSet([
        "Which ions are omitted as spectators?|unchanged aqueous ions|reacting ions|solid products|gases|0|Spectators remain unchanged.",
        "Net ionic form for AgNO3 + NaCl precipitation?|Ag+ + Cl- -> AgCl(s)|Na+ + NO3-|AgCl -> Ag + Cl2|AgNO3 -> Ag+|0|Silver chloride precipitates.",
        "Why cancel spectator ions?|they do not change|they are products only|they balance mass alone|they are solids|0|They appear unchanged both sides.",
        "In NaOH + HCl, net ionic reaction is:|H+ + OH- -> H2O|Na+ + Cl-|NaOH -> Na + OH|HCl -> H2 + Cl2|0|Hydrogen and hydroxide form water.",
        "What must remain balanced in a net ionic equation?|atoms and charge|only molecules|only volume|temperature and pressure|0|Conservation applies to atoms and charge.",
        "Which are spectators in KCl(aq)+AgNO3(aq)?|K+ and NO3-|Ag+ and Cl-|AgCl(s)|all ions|0|K+ and nitrate remain aqueous.",
        "What notation marks an insoluble product?| (s)|(aq)|(g)|(l)|0|Solid phase is marked s.",
        "Why keep state symbols in net ionic work?|identify aqueous and solid species|show valence electrons|set coefficients|mark catalysts|0|Phases determine spectators and precipitates.",
        "If all ions remain aqueous unchanged, net ionic reaction is:|no reaction|combustion|synthesis|decomposition|0|No species undergoes net chemical change.",
        "Charge on both sides of net ionic equation must:|match|be positive|be zero each side|alternate|0|Electrical charge is conserved."
      ]),
      "reaction-evidence": decodeSet([
        "Mixing solutions yields cloudy solid. Evidence for:|precipitation reaction|melting|evaporation|filtration only|0|Cloudiness can be a precipitate.",
        "Bubbles after acid contacts carbonate may be:|CO2 gas|oxygen atoms|liquid water|solid salt only|0|Acids and carbonates release CO2.",
        "A temperature rise without external heating suggests:|energy-releasing reaction|density change only|freezing|dissolving always|0|Reaction may release heat.",
        "Why does color change need context?|physical changes can alter color|colors never indicate reactions|atoms disappear|it changes mass|0|Color alone is not conclusive.",
        "What does a precipitate show?|insoluble product formed|gas condensed|solid melted|ions vanished|0|A new solid may have formed.",
        "Which observation can indicate gas formation?|bubbles|mass appears from nowhere|beaker shape|liquid becomes still|0|Bubbles can be a product gas.",
        "A glowing flame during combustion indicates:|chemical energy release|freezing|neutralization only|phase equilibrium|0|Combustion releases heat and light.",
        "Which event is not by itself reaction evidence?|crushing crystals|unexpected gas|new solid|lasting color from mixing|0|Crushing changes size physically.",
        "Why compare before-and-after samples?|identify new properties|change protons|remove need for controls|balance equations|0|Comparison reveals transformation.",
        "A smell changes after mixing. Best inference?|possible new volatile product|certain nuclear reaction|no reaction ever|mass conservation failed|0|Odor may signal a new substance."
      ]),
      "equation-reading": decodeSet([
        "In 4Fe + 3O2, coefficient of O2 is:|3|2|4|6|0|It is the number before formula.",
        "How many nitrogen atoms in 2N2O?|4|2|1|6|0|Coefficient times subscript gives four.",
        "In Ca(OH)2, oxygen count is:|2|1|3|4|0|Parentheses multiply OH twice.",
        "What does a subscript apply to?|preceding element or group|all formulas to left|arrow|coefficient only|0|Subscripts count atoms in formula.",
        "In 3Al2(SO4)3, sulfur atoms total:|9|3|6|12|0|Three formula units times three S.",
        "What is the coefficient when none is printed?|1|0|2|unknown|0|An omitted coefficient means one.",
        "How many total O in 2Ca(NO3)2?|12|6|8|10|0|Each unit has six O; double gives twelve.",
        "The arrow separates:|reactants and products|atoms and ions|coefficients and subscripts|solid and gas|0|Left reactants, right products.",
        "In 5H2O, number of hydrogen atoms?|10|5|2|7|0|Five molecules each contain two H.",
        "Why are parentheses used in a formula?|repeat a polyatomic group|show state|denote coefficient|mark a catalyst|0|Subscript outside multiplies the group."
      ])
    },
    "molecular-shapes": {
      "electron-domains": decodeSet([
        "A double bond counts as how many domains?|1|2|3|0|0|One bond region is one domain.",
        "How many domains around C in CO2?|2|4|3|1|0|Two C=O bonds give two.",
        "Domains around C in CH4?|4|2|3|5|0|Four C-H bonds surround carbon.",
        "How many domains around N in NH3?|4|3|1|2|0|Three bonds plus lone pair.",
        "Each lone pair counts as:|one domain|zero|two domains|one bonded atom|0|A lone pair is one region.",
        "Electron geometry for 3 domains?|trigonal planar|linear|tetrahedral|octahedral|0|Three domains arrange in a plane.",
        "Electron geometry for 5 domains?|trigonal bipyramidal|tetrahedral|linear|octahedral|0|Five domains adopt this arrangement.",
        "How many domains around S in SF6?|6|4|5|3|0|Six S-F bonds.",
        "Does a triple bond count as three domains?|No, one|Yes|Two|Zero|0|Multiple bond is one region.",
        "Domains around oxygen in H2O?|4|2|3|1|0|Two bonds and two lone pairs."
      ]),
      "shape-and-polarity": decodeSet([
        "Why is CO2 nonpolar overall?|linear dipoles cancel|C=O bonds nonpolar|carbon has lone pairs|molecule is ionic|0|Opposing bond dipoles cancel.",
        "Shape of H2O?|bent|linear|tetrahedral|trigonal planar|0|Two lone pairs bend water.",
        "Is NH3 polar?|yes|no, symmetric|only as a solid|cannot say with bonds|0|Pyramidal geometry leaves net dipole.",
        "Why is BF3 nonpolar?|symmetric dipoles cancel|B-F bonds are nonpolar|it is linear|has no bonds|0|Trigonal planar symmetry cancels dipoles.",
        "Shape of CH3Cl around carbon?|tetrahedral|linear|bent|trigonal planar|0|Four bonded domains around C.",
        "Molecular polarity depends on shape and:|bond dipoles|mass number|neutron count|boiling point only|0|Vector sum of bond dipoles matters.",
        "Is HCl molecule polar?|yes|no|only when frozen|ionic crystal|0|Different atoms create a dipole.",
        "Which is nonpolar by symmetry?|CCl4|H2O|NH3|SO2|0|Tetrahedral identical bonds cancel.",
        "What happens to equal opposite dipoles?|cancel|double|become ionic|rotate nuclei|0|Opposing vectors sum to zero.",
        "Why is CH2Cl2 usually polar?|unequal substituents prevent cancellation|all bonds nonpolar|linear symmetry|no dipoles|0|Its tetrahedral bond dipoles do not cancel."
      ]),
      "linear-bent": decodeSet([
        "Shape of BeCl2 gas molecule?|linear|bent|tetrahedral|trigonal pyramidal|0|Two domains give 180 degrees.",
        "Shape of SO2 around sulfur?|bent|linear|tetrahedral|octahedral|0|Lone pair bends the molecule.",
        "How many bonded atoms in AX2E?|2|1|3|4|0|AX2 means two bonded atoms.",
        "Ideal angle for two-domain linear geometry?|180 degrees|109.5|120|90|0|Domains lie opposite each other.",
        "Why is H2S bent?|two lone pairs on S|no electrons|three bonds|linear domains|0|Lone pairs alter atom arrangement.",
        "Which molecule is linear?|HCN|H2O|NH3|SO2|0|Two domains around carbon.",
        "AX2E2 molecular shape?|bent|linear|trigonal planar|tetrahedral|0|Two bonds and two lone pairs.",
        "In a bent molecule, what is the shape named from?|atomic positions|lone-pair positions only|electron geometry only|formula length|0|Shape describes bonded atom positions.",
        "Which has an approximately 120-degree electron geometry but bent shape?|SO2|CO2|CH4|BF3|0|SO2 has three electron domains.",
        "A central atom with two bonds, no lone pairs is:|linear|bent|trigonal planar|tetrahedral|0|Two domains make linear geometry."
      ]),
      trigonal: decodeSet([
        "Shape of BF3?|trigonal planar|trigonal pyramidal|bent|linear|0|Three bonds, no lone pair.",
        "Shape of NH3?|trigonal pyramidal|trigonal planar|linear|tetrahedral|0|One lone pair above three bonds.",
        "How many domains in AX3E?|4|3|5|2|0|Three bonds plus one lone pair.",
        "Ideal angle in trigonal planar BF3?|120 degrees|109.5|180|90|0|Three equal domains spread 120 degrees.",
        "What distinguishes AX3 from AX3E?|one lone pair in AX3E|one fewer bond|two central atoms|charge only|0|AX3E has a lone pair.",
        "Which has trigonal planar shape?|SO3|NH3|H2O|PCl3|0|Three bonding domains around sulfur.",
        "Which species is trigonal pyramidal?|PCl3|BF3|CO2|BeCl2|0|P has three bonds and a lone pair.",
        "Trigonal planar geometry has how many bonded atoms in AX3?|3|2|4|5|0|AX3 denotes three X atoms.",
        "What is electron geometry for NH3?|tetrahedral|trigonal planar|linear|octahedral|0|Four electron domains are tetrahedral.",
        "Does an AX3E lone pair appear in shape name?|No|Yes, as an atom|Only in ions|Always as fourth bond|0|Shape names count atoms only."
      ]),
      tetrahedral: decodeSet([
        "Shape of methane CH4?|tetrahedral|square planar|linear|bent|0|Four identical bonds form tetrahedron.",
        "Ideal tetrahedral angle?|109.5 degrees|180|120|90|0|Four domains spread in 3D.",
        "Shape of carbon in CF4?|tetrahedral|trigonal planar|linear|bent|0|Four bonded fluorines around carbon.",
        "How many domains in tetrahedral geometry?|4|2|3|6|0|Four electron regions.",
        "Shape of CH3Cl at carbon?|tetrahedral|linear|bent|trigonal planar|0|Four single bonds make tetrahedral geometry.",
        "What is the shape of SiH4?|tetrahedral|trigonal pyramidal|square planar|linear|0|Four Si-H bonds.",
        "In AX4, central atom has lone pairs?|0|1|2|4|0|A means four X and no E.",
        "What causes tetrahedral arrangement?|four domains repel|two domains align|three domains flatten|six atoms bond|0|Repulsion spreads four domains.",
        "Which has AX4 arrangement?|CCl4|NH3|H2O|CO2|0|CCl4 has four bonds.",
        "Why is tetrahedral shape three-dimensional?|bonds point above and below plane|all atoms lie in a line|has two atoms|no central atom|0|Four directions occupy 3D space."
      ]),
      "lone-pair-effects": decodeSet([
        "Which repels more strongly in VSEPR?|lone pair|bond pair|nucleus|isotope|0|Lone pairs occupy more space.",
        "Lone pairs usually make adjacent bond angles:|smaller|larger|exactly 180|unchanged always|0|Their repulsion compresses bonds.",
        "How many lone pairs on O in H2O?|2|1|0|3|0|Water's oxygen has two.",
        "Electron geometry of water?|tetrahedral|bent|linear|trigonal planar|0|Four total domains are tetrahedral.",
        "Molecular shape of water?|bent|tetrahedral|trigonal pyramidal|linear|0|Only two atoms define molecular shape.",
        "Shape of XeF2 with AX2E3?|linear|bent|trigonal planar|T-shaped|0|Three equatorial lone pairs leave axial F atoms.",
        "Why is NH3 angle below tetrahedral ideal?|lone-pair repulsion|bond pairs absent|nitrogen is linear|hydrogen is larger|0|Lone pair compresses H-N-H angles.",
        "Do lone pairs count as bonded atoms in shape name?|No|Yes|Only in AX2|Only for oxygen|0|Shape names use atom positions.",
        "AX4E molecular shape?|seesaw|tetrahedral|square planar|linear|0|Five domains with one lone pair yield seesaw.",
        "Which VSEPR domains are considered when predicting arrangement?|bonds and lone pairs|nuclei only|isotopes|molecular mass|0|All electron domains repel."
      ]),
      "dipole-cancellation": decodeSet([
        "Do three identical BF3 dipoles cancel?|yes|no|only in solution|only at low temperature|0|Trigonal symmetry cancels them.",
        "Which shape often allows cancellation of equal bonds?|symmetrical|asymmetrical|bent with lone pairs|random|0|Symmetry can yield zero net dipole.",
        "Why is H2O polar?|bent shape|linear symmetry|nonpolar O-H bonds|no lone pairs|0|Bent geometry leaves net dipole.",
        "A molecule with polar bonds may be nonpolar when:|dipoles cancel|it has odd atoms|it is liquid|it contains carbon|0|Geometry can cancel bond vectors.",
        "Which is nonpolar overall?|CO2|H2O|NH3|HCl|0|Linear CO2 dipoles oppose.",
        "Which is polar overall?|SO2|CO2|BF3|CCl4|0|Bent SO2 has net dipole.",
        "What vector sum determines molecular dipole?|bond dipoles|atomic masses|neutron spins|bond lengths only|0|Add individual dipole vectors.",
        "Can symmetrical CCl4 have polar bonds but nonpolar molecule?|Yes|No|Only as gas|No bonds are polar|0|Four dipoles cancel tetrahedrally.",
        "What can lone pairs do to molecular symmetry?|break it|always improve it|remove bonds|change protons|0|Lone pairs alter molecular shape.",
        "Why is HCN polar?|unequal ends give net dipole|two equal opposite bonds|tetrahedral symmetry|no electronegativity difference|0|Linear molecule has distinct ends."
      ])
    },
    properties: {
      "physical-chemical": decodeSet([
        "Density is which kind of property?|physical|chemical|nuclear|reactive|0|Measure without changing identity.",
        "Flammability is a:|chemical property|physical property|state variable only|unit|0|Combustion changes composition.",
        "Melting point describes:|physical property|chemical change|reactivity|flammability|0|Phase transition preserves substance identity.",
        "Which property involves forming new substances?|reactivity with acid|color|mass|density|0|Reaction changes chemical identity.",
        "Can color be observed without reaction?|Yes|No|Only in gas|Only with acid|0|Color is a physical property.",
        "Which is extensive?|mass|density|boiling point|color|0|Mass depends on sample amount.",
        "Which is intensive?|density|mass|volume|total heat|0|Density does not scale with sample size.",
        "Rust resistance describes:|chemical behavior|melting point|shape|volume|0|It concerns reaction with oxygen/moisture.",
        "Which is a physical property of copper?|electrical conductivity|flammability|acid reactivity|oxidation tendency|0|Conductivity is measured without reaction.",
        "Solubility is generally classified as:|physical property|nuclear property|chemical reaction only|charge|0|Dissolving need not change identity."
      ]),
      "matter-changes": decodeSet([
        "Ice melting is a:|physical change|chemical change|nuclear change|combustion|0|Water remains H2O.",
        "Iron rusting forms:|new substances|same iron shape|liquid iron|only ions in solution|0|Iron oxides are products.",
        "Cutting copper foil changes its:|shape only|element identity|proton count|chemical formula|0|Copper remains copper.",
        "Burning wood is mainly:|chemical change|physical change|melting|dissolving|0|Combustion forms new substances.",
        "Water boiling changes its:|state|formula|element identity|proton number|0|Liquid and vapor are H2O.",
        "Crushing chalk is generally:|physical change|chemical change|reaction with air|ionization|0|Particle size changes only.",
        "A precipitate forms when:|insoluble solid appears|liquid freezes|gas expands|metal bends|0|Reaction can produce a solid.",
        "Sugar dissolving in water is usually:|physical process|combustion|nuclear reaction|oxidation|0|Sugar molecules disperse unchanged.",
        "Which observation alone is weak evidence of reaction?|shape change|new gas product|new precipitate|persistent color from reaction|0|Shape can change physically.",
        "Chemical reaction rearranges which entities?|atoms|protons into new elements|nuclei always|mass into energy|0|Bonds rearrange atoms."
      ]),
      measurements: decodeSet([
        "Density equals:|mass/volume|volume/mass|mass x volume|mass + volume|0|Density is mass per volume.",
        "A 24g object occupies 8mL. Density?|3g/mL|16|32|0.33|0|24 divided by 8 is 3.",
        "Which unit fits density?|g/cm3|cm3/g2|g x cm3|mol/L|0|Mass per volume unit.",
        "Mass is measured with a:|balance|thermometer|ruler|burette|0|Balances compare mass.",
        "Volume of an irregular solid can be found by:|water displacement|weighing only|pH strip|magnetism|0|Displacement measures volume.",
        "Which property depends on sample amount?|volume|density|melting point|color|0|Volume is extensive.",
        "Why is density intensive?|does not depend on sample size|always changes with mass|has no units|is a reaction rate|0|Ratio remains characteristic.",
        "What is SI base unit for mass?|kilogram|liter|meter|second|0|Mass base unit is kilogram.",
        "A meniscus should be read at:|eye level|above eye|below table|any angle|0|Avoid parallax error.",
        "Why repeat a measurement?|assess precision|change substance identity|increase mass|remove uncertainty fully|0|Replicates reveal variation."
      ]),
      states: decodeSet([
        "Which state has fixed shape and volume?|solid|liquid|gas|plasma only|0|Solids retain both.",
        "Which state has fixed volume but takes container shape?|liquid|solid|gas|vacuum|0|Liquids flow but remain near fixed volume.",
        "Gas particles are generally:|far apart and mobile|fixed in lattice|bonded in crystal|motionless|0|Gas fills available space.",
        "Freezing changes liquid into:|solid|gas|plasma|solution|0|Freezing is liquid-to-solid.",
        "Condensation is gas changing to:|liquid|solid|plasma|gas|0|Condensation forms liquid.",
        "During melting, particle identity usually:|stays same|becomes element|loses protons|changes isotope|0|Only physical state changes.",
        "Which state is most compressible?|gas|liquid|solid|crystal|0|Gas particles have large spacing.",
        "Sublimation is direct change from:|solid to gas|gas to liquid|liquid to solid|gas to solid only|0|Some solids vaporize directly.",
        "What happens to average particle motion as temperature rises?|increases|stops|decreases always|becomes charge|0|Higher temperature means greater kinetic energy.",
        "Does boiling break water's covalent bonds?|No|Yes, all|Only oxygen bonds|Only in open air|0|Boiling separates molecules, not atoms."
      ]),
      mixtures: decodeSet([
        "A homogeneous mixture has:|uniform composition|visible layers always|one element only|fixed formula|0|Its composition is uniform.",
        "Salt water is best classified as:|homogeneous mixture|pure element|compound|heterogeneous solid|0|Dissolved salt forms a solution.",
        "How can sand be separated from water?|filtration|distillation only|magnetism always|chemical reaction|0|Sand particles are insoluble.",
        "Distillation separates liquids using different:|boiling behavior|atomic numbers|charges|colors only|0|Volatility differences enable separation.",
        "Chromatography separates based on differential:|partition/attraction|nuclear mass|proton charge|freezing only|0|Components move differently through phases.",
        "A mixture's components retain their:|chemical identities|shared formula|proton count change|new nuclei|0|Mixing is not necessarily reaction.",
        "Which is heterogeneous?|oil and water layers|salt solution|air|sugar water|0|Separate phases are visible.",
        "Can mixture composition vary?|Yes|No, fixed ratio|Only by reaction|Never|0|Mixtures lack fixed formula ratios.",
        "What separates iron filings from sand?|magnet|filter paper only|distillation|pH meter|0|Iron is magnetic.",
        "Separating salt by evaporation relies on water's:|volatility|atomic number|charge|density only|0|Water evaporates, salt remains."
      ]),
      "chemical-evidence": decodeSet([
        "A new insoluble solid in solution is a:|precipitate|solute|solvent|vapor|0|Precipitate is a formed solid.",
        "Bubbles during a reaction may indicate:|gas product|melting|density change|neutral atom|0|Gas formation can signal reaction.",
        "A color change proves reaction by itself?|No, interpret context|Yes, always|Never possible|Only with metals|0|Physical color changes also occur.",
        "Which observation supports chemical change?|new gas forms|solid is cut|water freezes|liquid is poured|0|A new substance may be gas.",
        "Temperature rises without heating. Possible cause?|exothermic reaction|physical sorting|mass measurement|filtration|0|Reaction may release heat.",
        "What is a precipitate evidence of?|new low-solubility product|evaporation only|atom melting|gas compression|0|A solid product formed.",
        "Why compare controls in an experiment?|separate reaction effect from background|increase concentration|change identity|avoid measuring|0|Controls help assign cause.",
        "Which sign is not conclusive alone?|temperature change|new compound identified|gas with reactants|precipitate from mixing|0|Heating or cooling can be physical.",
        "Persistent odor after mixing may reflect:|new volatile product|mass loss always|pure solvent|neutron release|0|A reaction can generate volatile compounds.",
        "What does evidence of reaction ultimately suggest?|composition changed|only shape changed|isotope changed|protons transferred|0|Chemical identity may have changed."
      ]),
      "conservation-matter": decodeSet([
        "Atoms in a chemical reaction are generally:|rearranged|created from nothing|destroyed|changed to elements always|0|Chemical bonds rearrange atoms.",
        "Mass is conserved in a closed chemical system because:|atoms are conserved|electrons vanish|products weigh zero|nuclei split|0|Same atoms remain in system.",
        "Why can an open flask seem to lose mass in reaction?|gas escapes|atoms disappear|balance fails always|solution changes state|0|Escaping gas leaves measured system.",
        "What must be equal in balanced equation?|each element's atom count|molecule shapes|temperatures|reaction rates|0|Conservation requires equal atoms.",
        "Does balancing alter chemical formulas?|No, coefficients change|Yes, subscripts change|Element symbols change|Atoms become ions|0|Subscripts define compounds.",
        "A sealed reaction vessel helps demonstrate:|mass conservation|molarity|density|pH neutrality|0|Products remain inside boundary.",
        "Total mass after a closed-system reaction is:|unchanged|always greater|always smaller|zero|0|Matter is conserved chemically.",
        "Which is conserved in ordinary chemical reactions?|number of each atom|molecule count always|bond count|phase|0|Elements' atoms are conserved.",
        "Why does a balanced equation use coefficients?|match atom totals|change atom identities|change isotopes|set pH|0|Coefficients adjust substance amounts.",
        "If gas is trapped, what happens to system mass?|remains accounted|vanishes|doubles|becomes charge|0|Closed boundary includes gas."
      ])
    },
    bonding: {
      "bond-types": decodeSet([
        "Covalent bonds involve electron:|sharing|transfer only|loss from both|nuclear fusion|0|Atoms share electron pairs.",
        "Ionic attraction joins which particles?|oppositely charged ions|neutral molecules|two electrons|protons and neutrons|0|Opposite charges attract.",
        "Metallic bonding includes:|delocalized electrons|fixed covalent pairs|molecular ions|shared neutrons|0|Valence electrons are mobile.",
        "NaCl is best modeled as:|ionic solid|discrete covalent molecule|metal alloy|nonpolar molecule|0|Na+ and Cl- form a lattice.",
        "H2 contains what bond type?|covalent|ionic|metallic|hydrogen bond|0|Two H atoms share electrons.",
        "What happens to electrons in NaCl formation?|transfer from Na to Cl|share equally|move from Cl to Na|enter nuclei|0|Na loses, Cl gains one.",
        "Which pair likely makes a covalent compound?|C and O|Na and Cl|K and F|Mg and O|0|Nonmetals commonly share electrons.",
        "Solid copper conducts due to:|mobile electrons|mobile nuclei|free ions|proton transfer|0|Delocalized electrons carry current.",
        "Molten NaCl conducts because:|ions move|atoms fuse|electrons are absent|molecules align|0|Mobile ions carry charge.",
        "Which material is a molecular covalent solid?|sugar|NaCl|copper|magnesium oxide|0|Sugar consists of covalent molecules."
      ]),
      polarity: decodeSet([
        "Electronegativity measures attraction for:|shared electrons|neutrons|ionic charges only|protons in nucleus|0|It describes bonding electron pull.",
        "Unequal covalent sharing creates:|partial charges|full ions always|nuclear change|metallic sea|0|Electron density becomes uneven.",
        "Which bond is polar?|H-Cl|Cl-Cl|N-N|O-O|0|Different atoms attract unequally.",
        "In H-Cl, which end is delta negative?|Cl|H|both equally|neither|0|Chlorine is more electronegative.",
        "A bond between identical atoms is usually:|nonpolar|ionic|strongly polar|metallic|0|Equal atoms share evenly.",
        "Larger electronegativity difference generally means:|greater bond polarity|lower atom count|zero bond energy|metallic structure|0|Sharing becomes more unequal.",
        "Partial charges are written as:|delta plus/minus|integer ion charges|mass numbers|subscripts|0|Polar bonds use partial-charge notation.",
        "Which molecule has a polar bond?|H-F|F2|Cl2|N2|0|H and F differ in electronegativity.",
        "Does a polar bond always make the whole molecule polar?|No, dipoles can cancel|Yes, always|Only in solids|Only for ions|0|Molecular geometry controls cancellation.",
        "Bond polarity depends chiefly on:|electronegativity difference|neutron difference|molar mass|number of shells only|0|Electronegativity predicts shared density."
      ]),
      "ionic-solids": decodeSet([
        "Formula unit for calcium fluoride?|CaF2|Ca2F|CaF|CaF3|0|One Ca2+ balances two F-.",
        "Why are ionic solids often brittle?|shifted layers repel|ions are neutral|electrons vanish|lattice has no order|0|Like charges can align after shift.",
        "What is a crystal lattice?|repeating ion arrangement|single molecule|electron orbit|gas mixture|0|Ions repeat in 3D.",
        "Solid ionic compounds usually have:|high melting points|no attractions|low boiling point always|free moving ions|0|Strong electrostatic forces require energy.",
        "Why do ionic solids not conduct as solids?|ions are fixed|no charged species|protons are absent|electrons are all removed|0|Ions cannot travel through lattice.",
        "What ratio does MgCl2 show?|1 Mg to 2 Cl|2 Mg to 1 Cl|1:1|3 Mg to 2 Cl|0|Charges require two chloride ions.",
        "What attracts Na+ and O2-?|electrostatic force|shared proton|hydrogen bonds|gravity alone|0|Opposite charges attract.",
        "What does ionic formula show?|simplest ion ratio|separate molecules|bond angles|electron orbitals|0|Formula units are ratios.",
        "Which solid contains polyatomic ions?|CaCO3|CO2|H2O|Cu metal|0|Carbonate is a polyatomic ion.",
        "What happens to an ionic crystal on melting?|ions become mobile|charges disappear|atoms become isotopes|protons flow|0|Liquid ions can move."
      ]),
      "covalent-molecules": decodeSet([
        "A methane molecule has how many C-H bonds?|4|2|3|5|0|Carbon bonds to four hydrogens.",
        "What is the formula of water?|H2O|HO2|H2O2|OH|0|Two H atoms and one O.",
        "What holds atoms in a covalent molecule?|shared electron pairs|opposite ions|delocalized metal sea|neutrons|0|Covalent bonds share electrons.",
        "How many atoms in one CO2 molecule?|3|2|1|4|0|One C and two O.",
        "Which is diatomic and covalent?|N2|NaCl|MgO|Cu|0|Two nitrogen atoms share a triple bond.",
        "In a molecular formula, subscript 3 means:|three atoms of preceding element|three molecules total|three charges|three bonds always|0|Subscripts count atoms.",
        "Which compound contains discrete molecules?|NH3|NaCl crystal|iron|CaF2 lattice|0|Ammonia is molecular.",
        "What is the formula for carbon monoxide?|CO|CO2|C2O|C2O3|0|One carbon and one oxygen.",
        "Covalent bonds form most commonly between:|nonmetals|two cations|two metals only|nuclei|0|Nonmetal atoms share electrons.",
        "Which species has a single covalent bond?|H2|N2|O2|CO2|0|H-H shares one pair."
      ]),
      "metallic-bonding": decodeSet([
        "What moves through a metal under an electric field?|delocalized electrons|nuclei|protons|fixed ions only|0|Mobile electrons carry current.",
        "Why can metals be hammered into sheets?|layers slide while bonding persists|all bonds break|atoms evaporate|electrons stop moving|0|Metallic bonding is nondirectional.",
        "What is the electron-sea model for?|metal bonding|ionic crystals|hydrogen bonding|molecular polarity|0|It describes delocalized valence electrons.",
        "Which is a metal at room temperature?|copper|oxygen|bromine|neon|0|Copper is a solid metal.",
        "Why do metals conduct heat well?|mobile electrons transfer energy|nuclei melt|ions disappear|bonds are absent|0|Electrons transport energy.",
        "Metal atoms in a solid are best viewed as:|positive centers in electron cloud|separate covalent molecules|negative ions in water|free protons|0|Delocalized electrons surround metal centers.",
        "Which property reflects metal bonding?|ductility|low conductivity|brittleness always|fixed molecular shape|0|Metal layers can slide.",
        "An alloy is generally a mixture involving:|metals|only gases|only ionic crystals|water and salt|0|Alloys combine metallic elements.",
        "Why is metallic bonding not a localized pair bond?|electrons are delocalized|protons are shared|atoms have no valence|neutrons conduct|0|Electrons extend through the solid.",
        "Which sample has metallic bonding?|aluminum foil|ice|sugar crystal|sodium chloride|0|Aluminum is a metal."
      ]),
      electronegativity: decodeSet([
        "Which atom attracts shared electrons more in H-F?|F|H|equally|neither|0|Fluorine is more electronegative.",
        "Electronegativity usually increases toward:|upper right|lower left|center only|Group 1 bottom|0|Fluorine is near the high end.",
        "Which bond has the greatest polarity?|H-F|H-H|Cl-Cl|N-N|0|H-F has a large difference.",
        "Why is C-H often treated as nearly nonpolar?|small electronegativity difference|identical atoms|ionic transfer|no electrons|0|The atoms' pulls are similar.",
        "A polar bond's shared pair shifts toward:|more electronegative atom|less electronegative atom|larger nucleus always|neutron-rich atom|0|The stronger electron attractor gains density.",
        "Which is more electronegative, O or S?|O|S|equal|neither|0|Oxygen lies higher in Group 16.",
        "What happens to electronegativity down a group generally?|decreases|increases|stays fixed|becomes zero|0|Greater size weakens attraction.",
        "Which bond is nonpolar covalent?|Cl-Cl|H-Cl|O-H|C=O|0|Identical atoms share evenly.",
        "What is delta-minus on a polar bond?|electron-rich end|electron-poor end|full cation|neutron site|0|Delta-minus marks greater electron density.",
        "Can electronegativity difference alone determine molecular polarity?|No, shape also matters|Yes, always|Only for salts|Only for gases|0|Dipole cancellation depends on geometry."
      ]),
      "intermolecular-forces": decodeSet([
        "Which force exists between all molecules?|London dispersion|ionic only|hydrogen bonding only|metallic only|0|All electron clouds fluctuate.",
        "Hydrogen bonding requires H attached to:|N, O, or F|C, Si, or P|Na, K, or Li|any metal|0|Highly polar H-X bonds enable it.",
        "Why does water have unusually high boiling point?|hydrogen-bond attractions|low molar mass|ionic lattice|no polarity|0|Intermolecular H bonds take energy to overcome.",
        "What is a dipole-dipole attraction between?|polar molecules|nuclei|identical ions only|metal atoms|0|Permanent dipoles align attractively.",
        "Which molecule has London forces only?|CH4|H2O|HCl|NH3|0|Methane is nonpolar.",
        "Larger electron clouds often have stronger:|dispersion forces|covalent bonds only|ionic charges|proton attraction|0|Large clouds are more polarizable.",
        "Intermolecular forces act primarily:|between molecules|inside nuclei|within protons|between isotopes only|0|They are attractions among particles.",
        "Which has hydrogen bonding?|NH3|CH4|CO2|CCl4|0|N-H groups can hydrogen bond.",
        "Boiling overcomes mainly:|intermolecular attractions|covalent bonds inside molecules|nuclear forces|proton charges|0|Molecules separate without breaking covalent bonds.",
        "Why can H2O molecules attract one another?|O-H polarity and lone pairs|ionic lattice|metallic sea|neutron transfer|0|Partial charges form H bonds."
      ])
    },
    "bohr-model": {
      shells: decodeSet([
        "First shell holds at most how many electrons?|2|8|18|32|0|The n=1 shell holds two.",
        "How are 10 electrons arranged simply?|2-8|8-2|2-6-2|10|0|Fill first shell, then second.",
        "Simple model for oxygen's 8 electrons?|2-6|2-8|6-2|8|0|Two occupy shell one.",
        "How many shells are occupied in sodium 2-8-1?|3|1|2|11|0|Three shell groups contain electrons.",
        "Which shell fills first in the basic model?|innermost|outermost|third|randomly|0|Electrons fill lower levels first.",
        "How many electrons fit in the second shell in this model?|8|2|18|32|0|Introductory capacity is eight.",
        "Arrangement for magnesium's 12 electrons?|2-8-2|2-10|8-4|2-8-1|0|Shell totals add to twelve.",
        "A model shows 2-8-7. Total electrons?|17|15|10|18|0|Sum the three shell counts.",
        "Which arrangement has a full first shell?|2-8|1-7|3-5|8-2|0|Two electrons fill shell one.",
        "For first 20 elements, third shell is commonly drawn holding up to:|8|2|18|32|0|Basic diagrams use 2-8-8."
      ]),
      valence: decodeSet([
        "Valence electrons occupy which shell?|outermost occupied|innermost|nucleus|unoccupied next shell|0|They are outer-shell electrons.",
        "Valence count in 2-8-1?|1|2|8|11|0|One electron is outermost.",
        "Valence count in 2-8-6?|6|2|8|16|0|The last shell contains six.",
        "Which atom has seven valence electrons?|2-7|2-8|2-1|2-8-2|0|Second shell has seven.",
        "Why are valence electrons important?|bonding behavior|neutron mass|nuclear size only|isotope identity|0|They participate in bonding.",
        "Which has a full outer shell: 2-8 or 2-7?|2-8|2-7|both|neither|0|Eight fills the second shell.",
        "How many valence electrons in 2-8-8?|8|2|18|0|0|Outer shell has eight.",
        "Which pair shares one valence electron each?|2-1 and 2-8-1|2-8 and 2-6|2-7 and 2-8|2-8-2 and 2-8-8|0|Both end in one.",
        "Do inner-shell electrons count as valence electrons?|No|Yes, all|Only neutrons|Only in ions|0|Valence means outermost occupied.",
        "A neutral atom with 7 outer electrons may tend to:|gain one|lose seven|gain seven protons|lose a neutron|0|One electron completes an octet."
      ]),
      "shell-capacity": decodeSet([
        "How many electrons fill shell one?|2|4|8|10|0|Its capacity is two.",
        "Where does electron 3 enter in a simple shell diagram?|second shell|first shell|nucleus|fourth shell|0|Shell one fills before shell two.",
        "Arrangement for 14 electrons?|2-8-4|2-7-5|8-6|2-8-8|0|The shell populations sum to 14.",
        "How many electrons can the first two shells hold together?|10|8|18|2|0|Two plus eight equals ten.",
        "A basic model shows 2-8-5. Element has Z:|15|13|10|5|0|Neutral electron total equals Z.",
        "Which shell is occupied third in 2-8-3?|third|first|second|fourth|0|The final group is shell three.",
        "Why fill inner shell before outer shell?|lower energy first|outer shell is heavier|nucleus requires it|electrons repel only outside|0|Electrons occupy lower energy levels.",
        "Arrangement for 18 electrons in first-20 model?|2-8-8|2-8-6|2-7-9|8-10|0|Three shells sum to eighteen.",
        "What is wrong with 2-9 for a basic model?|second shell exceeds eight|first shell is full|total is odd|no electrons shown|0|Second-shell capacity is eight.",
        "Electron total in 2-8-4?|14|12|10|16|0|Add 2, 8, and 4."
      ]),
      "valence-patterns": decodeSet([
        "How many valence electrons does a 2-8-3 atom have?|3|2|8|13|0|Count the outer group.",
        "Which main-group pair has matching valence count?|2-1 and 2-8-1|2-7 and 2-8|2-6 and 2-8-2|2-8 and 2-8-8|0|Each ends with one electron.",
        "A 2-8-7 atom is one electron short of:|outer octet|first duet|nucleus|third shell capacity|0|Seven plus one gives eight.",
        "Why can Group 1 elements behave alike?|one outer electron|same mass|same neutrons|same period|0|Valence patterns are similar.",
        "Which shell controls valence count?|outer occupied shell|first shell only|nucleus|next empty shell|0|Count outermost occupied electrons.",
        "How many valence electrons in 2-8-2?|2|8|10|12|0|Two are in the third shell.",
        "An atom with 2-8-6 is in which main-group family?|Group 16|Group 2|Group 18|Group 1|0|Six valence electrons indicate Group 16.",
        "A 2-8-1 atom most readily loses:|one outer electron|eight inner electrons|one proton|two neutrons|0|Single valence electron is lost.",
        "Which has the more stable outer shell?|2-8-8|2-8-7|2-8-6|2-8-1|0|Eight valence electrons complete shell.",
        "What remains true when an atom forms a simple ion?|proton count|electron count|valence count|charge|0|Ion formation does not change nucleus."
      ]),
      "ion-diagrams": decodeSet([
        "Na 2-8-1 becomes Na+. New arrangement?|2-8|2-8-1|2-7|2-8-2|0|Sodium loses its outer electron.",
        "How many electrons are shown for Mg2+?|10|12|14|8|0|Magnesium loses two of 12.",
        "Cl has 17 electrons. Cl- has:|18|16|17|34|0|Chloride gains one electron.",
        "Does forming O2- alter oxygen's proton number?|No|Yes, plus two|Yes, minus two|Only in water|0|An ion changes electrons.",
        "A 2+ ion has electron shells 2-8. Neutral atom had:|12 electrons|10|8|20|0|It had two extra electrons.",
        "Which diagram represents F- (10 electrons)?|2-8|2-7|2-8-1|8-2-1|0|Fluoride has a filled second shell.",
        "When drawing an anion, what must be added?|electrons|protons|neutrons|shells always|0|Negative charge means extra electrons.",
        "Al3+ contains how many electrons if Z=13?|10|13|16|3|0|Al loses three electrons.",
        "An ion's nucleus in a shell diagram should:|stay unchanged|gain electrons|lose protons|move outside|0|Only electron count changes.",
        "Which neutral atom has same electron count as Na+?|Ne|Na|Mg|Cl|0|Both have ten electrons."
      ]),
      "energy-levels": decodeSet([
        "Bohr shells represent electron:|energy levels|fixed atom sizes|proton paths|neutron clouds|0|Shells are energy levels.",
        "Can an electron occupy any arbitrary energy in an atom?|No, energies are quantized|Yes, continuously|Only in nucleus|Only in ions|0|Allowed energies are discrete.",
        "What happens when an electron absorbs the right energy?|moves to higher level|becomes a proton|leaves nucleus|loses charge|0|Absorption can excite an electron.",
        "An excited electron dropping levels can emit:|photon|neutron|proton|ion|0|Energy difference may be emitted as light.",
        "Why is Bohr useful in introductory learning?|shows shell occupancy|maps exact quantum paths|predicts all spectra|shows molecular shape|0|It visualizes simplified levels.",
        "What does modern orbital theory replace?|fixed circular paths|protons|quantized energy|nuclei|0|Orbitals are probability regions.",
        "An electron moving to a higher level must:|absorb energy|release energy|gain a proton|lose its charge|0|Excitation requires energy input.",
        "What sets photon energy in a transition?|energy-level difference|atomic mass alone|neutron count|container volume|0|Photon energy matches level gap.",
        "Are Bohr rings literal tracks?|No, simplified diagram|Yes, like planets|Only for ions|Only for neutrons|0|Modern theory does not use fixed orbits.",
        "What is shared by shell diagrams and quantum models?|quantized energy levels|exact circular tracks|no uncertainty|fixed electron locations|0|Both describe allowed energy states."
      ]),
      "electron-counts": decodeSet([
        "Total electrons in 2-8-5?|15|13|10|5|0|Add shell populations.",
        "Neutral atom with Z=19 has how many electrons?|19|18|20|39|0|Neutrality means e equals p.",
        "A 2-8-2 diagram has total:|12|10|8|2|0|Shell counts sum to twelve.",
        "If a neutral atom has 20 electrons, its Z is:|20|10|18|40|0|Neutral atom has 20 protons.",
        "Which shell diagram totals 9 electrons?|2-7|2-8|2-8-1|1-8-1|0|Two plus seven equals nine.",
        "An ion has 18 electrons and charge -1. Proton count?|17|18|19|1|0|One extra electron means 17 protons.",
        "How many electrons does Ca2+ have (Z=20)?|18|20|22|40|0|Calcium loses two electrons.",
        "What quick check validates a neutral shell diagram?|sum equals atomic number|sum equals mass number|outer shell equals neutrons|first shell is empty|0|Neutral e count equals Z.",
        "Which total matches 2-8-8?|18|16|20|10|0|Two plus eight plus eight.",
        "A 3- shell model is impossible because:|first shell capacity is 2|third shell is empty|electrons are negative|protons are absent|0|The first shell holds at most two."
      ])
    },
    "lewis-diagrams": {
      "count-electrons": decodeSet([
        "Total valence electrons in NH3?|8|5|6|10|0|N contributes five; H contributes three.",
        "How many valence electrons in CO?|10|8|12|16|0|C has four and O has six.",
        "For a 1- ion, adjust total electrons by:|add one|subtract one|add a proton|ignore charge|0|Negative charge adds electrons.",
        "How many valence electrons in NO3-?|24|23|25|18|0|5+18+1 equals 24.",
        "For a 2+ ion, electron count is adjusted by:|subtract two|add two|add one|ignore charge|0|Positive charge means fewer electrons.",
        "Valence count for sulfate SO4^2-?|32|30|34|24|0|6+4(6)+2 equals 32.",
        "How many valence electrons in CH4?|8|4|6|10|0|Carbon four plus hydrogen four.",
        "Which atom contributes six valence electrons?|oxygen|carbon|hydrogen|sodium|0|Oxygen is Group 16.",
        "How many valence electrons in CN-?|10|9|11|8|0|C four, N five, plus one.",
        "Why total valence electrons first?|conserve available electrons|find bond angles|count neutrons|set molecular mass|0|Every dot and bond uses this total."
      ]),
      "bonds-and-lone-pairs": decodeSet([
        "One Lewis line represents how many shared electrons?|2|1|4|6|0|One bond is one pair.",
        "Electrons in a triple bond?|6|2|4|3|0|Three shared pairs give six.",
        "How many lone pairs does NH3 nitrogen retain?|1|2|3|0|0|Three bonds leave one lone pair.",
        "Nonbonding electrons on water oxygen?|4|2|6|8|0|Two lone pairs contain four electrons.",
        "How many O-H bonds are in water?|2|1|3|0|0|Each H bonds to oxygen.",
        "What completes hydrogen's valence shell?|one bond|four bonds|octet|two lone pairs|0|One shared pair gives a duet.",
        "A double bond contains how many shared pairs?|2|1|3|4|0|Double means two pairs.",
        "How many lone pairs on each N in N2?|1|2|3|0|0|Triple bonding leaves one pair per N.",
        "What is a lone pair?|two electrons on one atom|shared pair|two protons|an ionic charge|0|Lone pairs are nonbonding electrons.",
        "Why check octets after placing bonds?|ensure stable valence counts|count isotopes|balance mass|find pH|0|Octet checks guide structure."
      ]),
      octets: decodeSet([
        "Hydrogen usually follows which rule?|duet|octet|twelve-electron|transition rule|0|Its first shell holds two.",
        "How many electrons surround carbon in methane?|8|4|10|2|0|Four bonds share eight electrons.",
        "Which common molecule has electron-deficient boron?|BF3|CH4|H2O|NH3|0|Boron has six around it.",
        "Why can BF3 be stable with six B electrons?|common octet exception|hydrogen duet|ionic lattice|expanded octet|0|Boron often has incomplete octet.",
        "Which second-row atom usually cannot exceed an octet?|oxygen|sulfur|xenon|iodine|0|Oxygen lacks available d orbitals in this model.",
        "Which molecule gives carbon an octet with two double bonds?|CO2|CH4|NH3|H2O|0|Two C=O bonds provide four pairs.",
        "An octet means how many valence electrons?|8|2|6|10|0|Octet is eight electrons.",
        "Which element commonly forms an incomplete-octet compound?|beryllium|neon|argon|fluorine|0|Be compounds can be electron-deficient.",
        "Why is an octet not universal?|known exceptions exist|electrons vanish|atoms lack nuclei|all bonds ionic|0|Duet and electron-deficient cases occur.",
        "Which atom is satisfied by two electrons?|hydrogen|carbon|oxygen|chlorine|0|Hydrogen follows a duet."
      ]),
      "formal-charge": decodeSet([
        "Formal charge equals valence e minus:|assigned e|neutrons|protons|bond angles|0|Use valence minus assigned electrons.",
        "In formal charge, one bond pair is assigned:|one electron to each atom|both to central atom|neither atom|one proton each|0|Bonding electrons split evenly.",
        "Formal charge on carbon in CH4?|0|+4|-4|+1|0|Four bonds assign four electrons to C.",
        "A good Lewis contributor often minimizes:|formal charges|atom count|bond pairs|electrons|0|Smaller charges are generally preferred.",
        "Formal charge on O with 2 lone pairs and 2 bonds?|0|-1|+1|+2|0|6 minus 4 nonbonding minus 2 assigned.",
        "What must sum to ion's total charge?|formal charges|bond lengths|neutrons|isotopes|0|Structure charges reproduce species charge.",
        "A positive formal charge indicates assigned electrons are:|below neutral valence count|above count|equal to mass number|shared twice|0|Atom is assigned fewer electrons.",
        "In NH4+, formal charge on N?|+1|0|-1|+4|0|N has four bonds and no lone pair.",
        "Why compare formal charges among structures?|rank plausible contributors|calculate molarity|count molecules|predict state symbols|0|Charge distribution helps assess structures.",
        "Formal charge is a bookkeeping tool, not literal:|measured atomic charge|electron count|bond line|molecular formula|0|It is assigned by a convention."
      ]),
      resonance: decodeSet([
        "Resonance contributors differ in placement of:|electrons|atomic nuclei|element identities|molecular formula|0|Only electron arrangements differ.",
        "Do resonance forms move atoms?|No|Yes, every time|Only hydrogen|Only in solids|0|Atom connectivity remains fixed.",
        "Real resonance hybrid is best described as:|delocalized structure|rapidly switching drawings|one contributor only|a mixture of molecules|0|Electrons are delocalized.",
        "How many equivalent contributors for carbonate?|3|1|2|4|0|The C=O placement varies over three oxygens.",
        "Which species commonly has resonance?|NO3-|CH4|NH3|NaCl crystal|0|Nitrate has delocalized bonding.",
        "What stays the same among resonance forms?|atom positions|double-bond position|formal charge locations|electron placement|0|Only electron placement changes.",
        "Why draw multiple contributors?|show delocalized electrons|show atom motion|change formula|count neutrons|0|One drawing cannot show shared density.",
        "A resonance hybrid bond order may be:|between single and double|always zero|always triple|ionic only|0|Delocalization gives intermediate bond character.",
        "Which is not a resonance change?|moving an atom|moving a pi pair|shifting a lone pair|relocating a double bond|0|Nuclei do not move in resonance.",
        "Equivalent resonance contributors usually have:|equal energy|different atoms|different total charge|different formulas|0|Symmetry makes them equivalent."
      ]),
      "polyatomic-structures": decodeSet([
        "How many valence electrons in NH4+?|8|9|10|6|0|5+4-1 equals eight.",
        "NO2- has how many total valence electrons?|18|17|19|16|0|5+12+1 equals eighteen.",
        "How should an ion Lewis structure be enclosed?|brackets with charge|parentheses without charge|curly braces only|no boundary|0|Show brackets and ionic charge.",
        "What adjustment for a 2- ion?|add two electrons|subtract two|add two protons|remove two atoms|0|Negative charge adds electrons.",
        "How many valence electrons in CO3^2-?|24|22|26|18|0|4+18+2 equals 24.",
        "Which atom is central in NO3-?|nitrogen|oxygen|hydrogen|none|0|N is the central atom.",
        "What is the net formal-charge sum for SO4^2-?| -2|0|+2|-4|0|Sum must equal ion charge.",
        "Why use parentheses around multiple polyatomic ions?|keep each group intact|show resonance|indicate a bond|mark isotopes|0|Parentheses multiply the entire ion.",
        "What changes electron count for NH4+ compared with NH3?|remove one electron|add one electron|remove one proton|add one neutron|0|Positive charge means one fewer electron.",
        "Which ion has 32 valence electrons?|SO4^2-|NO3-|NH4+|OH-|0|S/O count plus two extra totals 32."
      ]),
      "multiple-bonds": decodeSet([
        "When can a double bond help a Lewis structure?|central atom lacks octet|hydrogen has 8|all atoms are noble gases|no valence e remain|0|Sharing another pair completes octets.",
        "Bond order of N2 in its common Lewis structure?|3|1|2|4|0|Nitrogen atoms form a triple bond.",
        "How many pi bonds in a double bond?|1|0|2|3|0|Double bonds contain one pi bond.",
        "A triple bond contains how many sigma bonds?|1|0|2|3|0|One sigma and two pi bonds.",
        "What is the Lewis bond in O2 commonly?|double|single|triple|ionic|0|O2 is commonly drawn with O=O.",
        "Why use a multiple bond in CO2?|complete carbon octet|change carbon identity|add oxygen atoms|remove valence electrons|0|Two double bonds fill C's octet.",
        "Which bond is shortest generally?|triple|single|double|all equal|0|Higher bond order is shorter.",
        "Compared with a single bond, a triple bond is usually:|stronger|weaker|same strength|noncovalent|0|More shared pairs increase bond strength.",
        "How many shared electrons are in C=C?|4|2|6|8|0|Two shared pairs equal four electrons.",
        "Adding a bond pair changes total valence electron count?|No|Yes, adds two|Yes, removes two|Only for ions|0|Electrons are rearranged, not added."
      ])
    },
    ions: {
      "ion-charge": decodeSet([
        "An ion has 12p and 10e. Charge?|+2|-2|+1|0|0|12 minus 10 is +2.",
        "An atom gains one electron. Charge?| -1|+1|0|-2|0|Added electron is negative.",
        "What changes when Mg becomes Mg2+?|loses two electrons|gains two electrons|loses two protons|gains two neutrons|0|Mg2+ has two fewer electrons.",
        "An anion is formed by electron:|gain|loss|proton gain|neutron loss|0|Added electrons make negative ions.",
        "A cation carries what net charge?|positive|negative|zero|alternating|0|Cations are positive.",
        "A species has 9p and 10e. Name its charge:|-1|+1|+2|0|0|There is one extra electron.",
        "Does Na+ contain more electrons than neutral Na?|No, one fewer|Yes, one more|Same number|No protons|0|Positive sodium loses an electron.",
        "Each electron contributes what charge?| -1|+1|0|+2|0|Electrons are negative.",
        "A neutral atom loses two electrons. Result?|2+ ion|2- ion|neutral ion|new isotope|0|Removing negative charge leaves +2.",
        "Which count is unchanged in ordinary ionization?|protons|electrons|net charge|valence electrons|0|Nucleus remains the same."
      ]),
      "neutral-formulas": decodeSet([
        "Formula for Al3+ with O2-?|Al2O3|AlO|Al3O2|AlO2|0|Two plus three charges balance.",
        "Formula for Ca2+ with F-?|CaF2|Ca2F|CaF|Ca2F2|0|Two fluoride ions balance calcium.",
        "How many K+ balance one S2-?|2|1|3|4|0|Two +1 charges offset -2.",
        "Formula from Mg2+ and N3-?|Mg3N2|MgN|Mg2N3|MgN2|0|Total charges become zero.",
        "Formula of Al3+ with Cl-?|AlCl3|Al3Cl|AlCl|Al2Cl3|0|Three chloride ions balance Al3+.",
        "Smallest ratio for 2+ and 2- ions?|1:1|2:1|1:2|2:3|0|Equal charges cancel one-to-one.",
        "Formula for Na+ with O2-?|Na2O|NaO|NaO2|Na3O|0|Two sodium ions balance oxide.",
        "Formula for Ba2+ and N3-?|Ba3N2|BaN|Ba2N3|BaN2|0|Six positive and six negative charges.",
        "Formula for Li+ with P3-?|Li3P|LiP|LiP3|Li2P|0|Three lithium ions offset phosphide.",
        "Why reduce ionic subscripts to simplest ratio?|formula unit is empirical|ions become neutral atoms|mass decreases|charge vanishes|0|Ionic formulas show simplest ratio."
      ]),
      cations: decodeSet([
        "What does sodium lose to become Na+?|one electron|one proton|one neutron|two electrons|0|Loss of one electron gives +1.",
        "Magnesium forms which common ion?|Mg2+|Mg+|Mg2-|Mg3+|0|Group 2 magnesium loses two electrons.",
        "Why do metals often form cations?|lose valence electrons|gain protons|gain neutrons|share nuclei|0|Electron loss is favorable for many metals.",
        "Aluminum commonly forms what charge?|+3|+1|+2|-3|0|Al commonly loses three electrons.",
        "A cation has fewer what than its neutral atom?|electrons|protons|neutrons|nucleons|0|Cation formation removes electrons.",
        "What ion does potassium typically form?|K+|K2+|K-|K2-|0|Group 1 metals lose one electron.",
        "Which cation is produced by losing two electrons?|Ca2+|Cl-|O2-|N3-|0|Calcium loses two electrons.",
        "How many electrons does Fe3+ lack versus Fe atom?|3|1|2|4|0|Charge +3 means three fewer electrons.",
        "What balances positive charge in a compound?|anions|more cations|neutrons|electrons moving freely|0|Oppositely charged ions balance.",
        "Does cation formation alter atomic number?|No|Yes, increases it|Yes, decreases it|Only in water|0|Proton count is unchanged."
      ]),
      anions: decodeSet([
        "Chlorine gains one electron. Product?|Cl-|Cl+|Cl2+|Cl0|0|One extra electron gives -1.",
        "Oxygen commonly forms which ion?|O2-|O-|O2+|O3-|0|Oxygen gains two electrons.",
        "Why do many nonmetals form anions?|gain electrons|lose protons|gain nuclei|lose neutrons|0|Electron gain makes negative ions.",
        "How many electrons does N3- have beyond neutral N?|3|1|2|4|0|Charge -3 means three added electrons.",
        "A sulfide ion has charge:|2-|2+|1-|1+|0|Sulfur gains two electrons.",
        "What is the common ion of bromine?|Br-|Br+|Br2-|Br3-|0|Halogens commonly gain one electron.",
        "An anion contains more what than its parent atom?|electrons|protons|neutrons|nuclei|0|Electron gain produces negative charge.",
        "Which pair are anions?|F- and S2-|Na+ and Mg2+|Al3+ and K+|Ca2+ and Cl-|0|Both listed ions are negative.",
        "What change forms oxide from oxygen atom?|gain two electrons|lose two electrons|gain two protons|lose two neutrons|0|O2- gains two electrons.",
        "Does gaining electrons change element identity?|No|Yes, always|Only in solids|Only by two|0|Proton number defines element."
      ]),
      "charge-counting": decodeSet([
        "Species has 15p and 18e. Net charge?|3-|3+|1-|0|0|Three excess electrons give -3.",
        "A 2+ ion has 20 protons. Electron count?|18|20|22|40|0|Subtract two from proton count.",
        "How many electrons in Cl- (Z=17)?|18|17|16|34|0|Anion has one extra electron.",
        "An ion with 26p and 23e has charge:|3+|3-|1+|0|0|Protons exceed electrons by three.",
        "A species with 8p and 8e is:|neutral|1+|1-|2-|0|Equal charges yield zero.",
        "For charge, subtract which count from protons?|electrons|neutrons|mass number|shell number|0|Net charge is p minus e.",
        "A 1- ion has how many extra electrons?|1|2|0|protons|0|One excess electron gives -1.",
        "If Mg2+ has 10 electrons, its proton count is:|12|8|10|14|0|Magnesium has atomic number 12.",
        "Which has net charge zero?|11p,11e|10p,11e|12p,10e|8p,10e|0|Equal proton and electron counts.",
        "An ion has 9p and 7e. Charge?|2+|2-|1+|0|0|Difference is +2."
      ]),
      polyatomic: decodeSet([
        "Charge on sulfate, SO4?|2-|1-|2+|0|0|Sulfate is SO4^2-.",
        "How many nitrate ions balance Ca2+?|2|1|3|4|0|Two NO3- ions offset +2.",
        "Formula for ammonium and sulfate?|(NH4)2SO4|NH4SO4|NH4(SO4)2|N2H8SO3|0|Two +1 ammoniums balance sulfate.",
        "Why use parentheses in Ca(NO3)2?|two nitrate groups|one nitrate atom|charge is positive|nitrogen is central|0|Parentheses multiply the whole ion.",
        "What is the charge on hydroxide OH-?|-1|+1|-2|0|0|Hydroxide carries one negative charge.",
        "Formula with Al3+ and hydroxide OH-?|Al(OH)3|AlOH|Al2OH|Al(OH)2|0|Three hydroxides balance aluminum.",
        "Carbonate carries which charge?|2-|1-|3-|2+|0|CO3^2- is carbonate.",
        "Polyatomic ions are best treated as:|charged groups|single atoms|neutral molecules always|electron shells|0|Group keeps its identity in formulas.",
        "Formula for Na+ and carbonate?|Na2CO3|NaCO3|Na(CO3)2|Na3CO3|0|Two sodium ions balance -2.",
        "In Ca(NO3)2, number of nitrogen atoms?|2|1|3|6|0|Each nitrate contains one nitrogen."
      ]),
      lattice: decodeSet([
        "What holds NaCl crystal ions together?|electrostatic attraction|shared electron pairs|gravity|hydrogen bonds|0|Opposite charges attract.",
        "Why does solid NaCl not conduct well?|ions fixed in lattice|no charged particles|electrons are protons|salt is molecular gas|0|Solid ions cannot move freely.",
        "When molten, ionic compounds conduct because:|ions can move|nuclei flow|charges disappear|bonds become covalent|0|Mobile ions carry current.",
        "An ionic crystal is made of repeating:|ion arrangement|discrete NaCl molecules|neutral atoms only|electron pairs only|0|Lattices extend throughout solid.",
        "Why can ionic solids be brittle?|like-charge layers repel when shifted|ions are uncharged|electrons melt|crystals contain gas|0|Shifting aligns like charges.",
        "What does formula unit describe?|simplest ion ratio|one molecule|one crystal cell always|one electron pair|0|Formula gives ratio, not molecule.",
        "Which ion surrounds a cation in a lattice?|anions|only cations|neutrons|electrons alone|0|Opposite charges neighbor each other.",
        "Why are many ionic solids high-melting?|strong charge attractions|weak dispersion only|free gas particles|covalent molecule rotation|0|Separating the lattice needs energy.",
        "In a 1:2 lattice ratio, what is balanced?|total charge|atom size|neutron number|electron shells|0|Stoichiometry makes net charge zero.",
        "What forms the extended crystal pattern?|alternating charged ions|isolated molecules|proton clouds|metal atoms only|0|Ions repeat in three dimensions."
      ])
    },
    "periodic-table": {
      map: decodeSet([
        "Horizontal table row is a:|period|group|family|block only|0|Rows are periods.",
        "Vertical table column is a:|group|period|isotope|shell|0|Columns are groups.",
        "Elements are arranged by increasing:|atomic number|neutron count|density|melting point|0|Atomic number sets modern order.",
        "Element symbol Na represents:|sodium|nitrogen|neon|nickel|0|Na is sodium's symbol.",
        "Where is period 2 found?|second row|second column|Group 2|bottom row|0|Period numbers mark rows.",
        "Group number runs vertically or horizontally?|vertically|horizontally|diagonally|through isotopes|0|Groups are columns.",
        "Elements in one period have similar:|occupied principal shell|neutron count|mass number|charge|0|Period tracks shell level.",
        "What does an element square usually display?|symbol and atomic number|only neutrons|reaction rate|electron mass|0|Element boxes identify basic data.",
        "Which direction generally increases atomic number?|left to right|right to left|bottom to top only|randomly|0|Rows proceed in increasing Z.",
        "What separates many metals from nonmetals?|staircase line|Group 18|period 1|atomic mass zero|0|Metalloids border the staircase."
      ]),
      families: decodeSet([
        "Group 18 elements are:|noble gases|halogens|alkali metals|lanthanides|0|Noble gases occupy Group 18.",
        "Which family is Group 17?|halogens|noble gases|alkaline earths|alkali metals|0|Halogens are Group 17.",
        "Group 1 metals are called:|alkali metals|halogens|noble gases|transition metals|0|Group 1 is alkali-metal family.",
        "Which element is a noble gas?|neon|chlorine|sodium|calcium|0|Neon is in Group 18.",
        "Which is an alkaline-earth metal?|magnesium|potassium|iodine|argon|0|Magnesium belongs to Group 2.",
        "Transition metals occupy chiefly the table's:|center|far upper right|Group 18 only|first period|0|d-block metals fill the center.",
        "Which pair belongs to halogens?|F and Cl|Na and K|He and Ne|Mg and Ca|0|Fluorine and chlorine are halogens.",
        "Why do noble gases react relatively little?|filled valence shells|no protons|high neutron count|no electron cloud|0|Their outer shells are stable.",
        "Which is an alkali metal?|lithium|oxygen|bromine|xenon|0|Lithium is Group 1.",
        "Which family commonly forms -1 ions?|halogens|noble gases|alkali metals|Group 2 metals|0|Halogens gain one electron."
      ]),
      "atomic-number-order": decodeSet([
        "What defines the next element in table order?|one additional proton|one extra neutron|one extra shell|one fewer electron|0|Z rises by one.",
        "Which element follows carbon by atomic number?|nitrogen|boron|oxygen|helium|0|Nitrogen has Z=7 after carbon's 6.",
        "Atomic number 11 belongs to:|sodium|magnesium|neon|aluminum|0|Sodium has 11 protons.",
        "What is the symbol for potassium?|K|P|Po|Pt|0|Potassium's symbol is K.",
        "Which element has Z=17?|chlorine|sulfur|argon|phosphorus|0|Chlorine has 17 protons.",
        "Why is carbon always Z=6?|six protons define carbon|six neutrons define it|six shells|six isotopes|0|Proton count sets identity.",
        "Which element has 20 protons?|calcium|argon|potassium|scandium|0|Calcium's atomic number is 20.",
        "What happens to proton number moving one square right?|usually increases by one|drops by one|doubles|stays fixed|0|Sequential entries increase Z.",
        "Which symbol is iron?|Fe|Ir|I|F|0|Fe is iron's symbol.",
        "An atom with Z=8 is:|oxygen|carbon|nitrogen|fluorine|0|Eight protons identify oxygen."
      ]),
      "metals-nonmetals": decodeSet([
        "Which element is a metal?|copper|oxygen|chlorine|neon|0|Copper is a metal.",
        "Which element is a nonmetal?|sulfur|sodium|iron|calcium|0|Sulfur is a nonmetal.",
        "Metals commonly conduct because they have:|mobile electrons|fixed neutrons|no valence electrons|ionic gas|0|Delocalized electrons carry charge.",
        "Which property is typical of many metals?|malleability|brittleness in all states|poor conduction|low density always|0|Many metals can be shaped.",
        "Nonmetals are mostly located on the:|upper right|lower left|center block|Group 1 only|0|Most nonmetals lie right of staircase.",
        "Which element is a metalloid?|silicon|sodium|fluorine|helium|0|Silicon borders metal/nonmetal regions.",
        "Which is more likely to form a cation?|metal atom|noble gas|halogen|oxygen atom|0|Metals often lose electrons.",
        "Which is a common nonmetal trait?|poor electrical conduction|malleable solid|metallic luster always|mobile electron sea|0|Many nonmetals conduct poorly.",
        "Is mercury a metal?|Yes|No, a halogen|No, a noble gas|Only as a gas|0|Mercury is a liquid metal.",
        "What region contains most transition metals?|center block|upper-right corner|Group 18|hydrogen only|0|Transition metals occupy d-block center."
      ]),
      "group-patterns": decodeSet([
        "Why can Group 1 elements have similar chemistry?|one valence electron|same neutron count|same mass|same period|0|Shared valence pattern matters.",
        "How many valence electrons do Group 2 atoms have?|2|1|7|8|0|Group 2 has two outer electrons.",
        "Main-group family similarity chiefly reflects:|valence electrons|neutron numbers|nuclear size|isotope abundance|0|Outer electrons drive bonding.",
        "What ion charge commonly forms from Group 1?|+1|+2|-1|-2|0|Losing one electron yields +1.",
        "Group 17 atoms often gain how many electrons?|1|2|7|8|0|One electron completes the valence shell.",
        "Which elements share a family?|Li and Na|Li and Be|Na and Cl|He and O|0|Both lithium and sodium are Group 1.",
        "Group 18 atoms have a generally:|full valence shell|single valence electron|half-filled shell|missing nucleus|0|Filled outer shells are stable.",
        "Why do Group 2 metals often form 2+ ions?|lose two valence electrons|gain two protons|lose two neutrons|gain two shells|0|Two electron loss gives +2.",
        "Which pair has related chemistry?|F and Cl|F and Na|Ne and Mg|C and Ar|0|Both F and Cl are halogens.",
        "Can transition metals have multiple ion charges?|Yes|No, always +1|No, always neutral|Only as gases|0|d-electron behavior permits variable charges."
      ]),
      "period-trends": decodeSet([
        "Atomic radius generally does what across a period?|decreases|increases|stays identical|becomes zero|0|Effective nuclear pull strengthens.",
        "Atomic radius generally changes down a group by:|increasing|decreasing|staying fixed|alternating only|0|Additional shells enlarge atoms.",
        "Why does radius shrink across a period?|greater effective nuclear attraction|fewer protons|more occupied shells|neutron loss|0|Electrons are drawn closer.",
        "Which is larger: Na or Cl?|Na|Cl|same size|cannot compare period 3|0|Radius decreases left to right.",
        "Ionization energy generally rises across a period because:|electrons held more strongly|atoms gain shells|nuclei lose protons|radius increases|0|Removing an electron becomes harder.",
        "Which has larger radius: Li or K?|K|Li|equal|only ions differ|0|Potassium has more occupied shells.",
        "Electronegativity often increases across a period toward:|upper right|lower left|center only|Group 1|0|Fluorine is highly electronegative.",
        "What happens to shielding down a group?|increases|vanishes|stays zero|reverses charge|0|More inner shells shield valence electrons.",
        "Which atom is smaller: F or I?|F|I|same size|depends on isotope|0|Iodine has more shells.",
        "Metallic character generally increases toward:|lower left|upper right|Group 18|period 1 only|0|Lower-left elements lose electrons readily."
      ]),
      "reactivity-families": decodeSet([
        "Why does potassium react readily with water?|loses outer electron easily|has full shell|is noble gas|gains protons|0|Its valence electron is easily removed.",
        "Which halogen is more reactive: F or I?|F|I|equal always|neither reacts|0|Fluorine strongly attracts electrons.",
        "What does sodium commonly form?|Na+|Na-|Na2-|Na3+|0|Group 1 loses one electron.",
        "Why are noble gases relatively unreactive?|stable valence shells|no electrons|high density|no nucleus|0|Their outer shells are filled.",
        "Which metal reacts more vigorously with water: Li or K?|K|Li|same rate|neither|0|Group 1 reactivity increases downward.",
        "Which halogen can displace bromide: chlorine or iodine?|chlorine|iodine|both equally|neither|0|Chlorine is more reactive than bromine.",
        "A Group 17 atom tends to:|gain one electron|lose one electron|gain two protons|lose its nucleus|0|One electron fills its outer shell.",
        "Which element is least reactive among these?|argon|sodium|fluorine|potassium|0|Argon is a noble gas.",
        "Why do Group 1 metals form similar compounds?|each loses one valence electron|all have equal mass|all are isotopes|same number of neutrons|0|Their outer-electron pattern is shared.",
        "Which order increases alkali metal reactivity?|Li, Na, K|K, Na, Li|Na, Li, K|K, Li, Na|0|Reactivity increases down the group."
      ])
    },
    "lab-safety": {
      prepare: [
        q("What should be checked before opening a reagent?", ["Procedure hazards", "Color preference", "Cleanup schedule only", "Partner's notes"], 0, "Risk review comes first."),
        q("Why read every procedure step in advance?", ["To anticipate hazards", "To skip measurements", "To choose waste by color", "To avoid supervision"], 0, "Preparation prevents improvising."),
        q("Which clothing choice is safest near chemicals?", ["Closed shoes and required coat", "Sandals and loose sleeves", "Shorts and dangling jewelry", "Bare feet and gloves"], 0, "Cover skin and feet."),
        q("What should be tied back before lab work?", ["Long hair", "Safety goggles", "Gloves", "Apron"], 0, "Loose hair can catch fire."),
        q("Why locate the eyewash before beginning?", ["Fast access after eye exposure", "To rinse all glassware", "To measure distilled water", "To cool reaction mixtures"], 0, "Seconds matter after splashes."),
        q("A procedure lists an unfamiliar chemical. What next?", ["Ask about its hazards", "Smell it directly", "Pour some into a sink", "Mix it with water first"], 0, "Identify risk before use."),
        q("Which action protects a stock reagent from contamination?", ["Use a clean dedicated tool", "Return excess to the bottle", "Share a wet spatula", "Leave the cap open"], 0, "Clean tools protect purity."),
        q("Why should work surfaces be cleared before setup?", ["Reduce clutter and spills", "Increase reaction rate", "Make waste disappear", "Replace goggles"], 0, "Clear benches prevent accidents."),
        q("When may food or drink be present in a lab?", ["Never during lab work", "Only beside sealed acids", "After washing the beaker", "If wearing gloves"], 0, "Eating risks chemical ingestion."),
        q("What should you do if directions seem unclear?", ["Pause and ask the instructor", "Guess and proceed", "Skip the safety step", "Ask a classmate to taste it"], 0, "Do not improvise procedures.")
      ],
      respond: [
        q("An unknown liquid spills. What is the first response?", ["Warn others and alert instructor", "Wipe it with bare hands", "Pour bleach on it", "Push it into a drain"], 0, "Unknown spills need trained response."),
        q("A chemical enters an eye. What action is appropriate?", ["Use eyewash and alert instructor", "Rub the eye dry", "Wait for pain", "Neutralize with another chemical"], 0, "Flush promptly as directed."),
        q("How should a minor cut from glass be handled?", ["Tell the instructor promptly", "Hide it under a glove", "Rinse glass into sink", "Continue until class ends"], 0, "Report every injury."),
        q("A burner ignites a sleeve. What should the student do?", ["Use the lab fire response and call for help", "Run through the room", "Reach for a solvent", "Fan the flame"], 0, "Follow emergency training immediately."),
        q("What is the safe response to broken glass?", ["Keep clear and notify instructor", "Pick it up by hand", "Sweep it into regular trash", "Leave it in a sink"], 0, "Use designated cleanup tools."),
        q("When should an injury be reported?", ["Immediately", "Only if it needs stitches", "At the end of the week", "Only if witnessed"], 0, "Prompt reporting enables care."),
        q("Why must spills be reported even when small?", ["The substance may be hazardous", "Small spills are always harmless", "Reporting changes the formula", "It prevents evaporation"], 0, "Risk depends on material."),
        q("Where should a student go during an evacuation?", ["The assigned meeting point", "Back to collect a bag", "A storage cabinet", "The nearest chemical room"], 0, "Account for everyone outside."),
        q("What should follow a chemical skin exposure?", ["Use the posted rinse procedure", "Cover with powder", "Apply an unknown neutralizer", "Wait for a rash"], 0, "Follow exposure instructions promptly."),
        q("A classmate feels dizzy near a reaction. What should you do?", ["Alert instructor and move to safety", "Offer the reaction mixture", "Open more reagent bottles", "Ignore it if brief"], 0, "Get help and avoid exposure.")
      ],
      "chemical-labels": [
        q("What does a flame pictogram warn about?", ["Fire hazard", "Radioactivity", "Compressed gas only", "Eye protection"], 0, "It signals flammability hazards."),
        q("What information does a product label identify?", ["Chemical identity and hazards", "Student grades", "Glassware volume only", "Reaction yield"], 0, "Labels identify contents and risk."),
        q("What should be done before using a corrosive liquid?", ["Read its precautions", "Check its taste", "Heat it uncovered", "Pour it into any bottle"], 0, "Follow label handling controls."),
        q("What does a skull-and-crossbones symbol indicate?", ["Acute toxicity hazard", "Low temperature", "Water solubility", "Glass breakage"], 0, "It warns of severe toxicity."),
        q("Why check concentration on a reagent label?", ["It affects hazard and amount", "It gives the bottle weight", "It replaces the procedure", "It names the student"], 0, "Concentration changes chemical risk."),
        q("A container lacks a readable label. How should it be used?", ["Do not use; ask instructor", "Guess from liquid color", "Smell it to identify", "Write a likely name"], 0, "Never use unidentified chemicals."),
        q("What does an exclamation-mark pictogram commonly signal?", ["Irritant or harmful effects", "Guaranteed explosiveness", "Safe drinking water", "Metallic bonding"], 0, "It marks several lower-severity hazards."),
        q("Why keep the original label on a reagent bottle?", ["Preserve identity and safety details", "Improve its color", "Make it easier to heat", "Prevent all reactions"], 0, "Identity and warnings must remain clear."),
        q("Which source governs safe handling when label advice is unfamiliar?", ["Instructor and approved safety information", "A guess based on smell", "A social media post", "A classmate's memory"], 0, "Use authoritative lab guidance."),
        q("What should the signal word on a label help communicate?", ["Relative hazard severity", "Molar mass", "Boiling point only", "Student age"], 0, "Signal words indicate hazard level.")
      ],
      equipment: [
        q("What is a graduated cylinder mainly used to measure?", ["Liquid volume", "Mass", "Temperature", "Pressure"], 0, "Its graduations measure volume."),
        q("Which tool is designed to transfer a small liquid volume accurately?", ["Pipette", "Watch glass", "Mortar", "Tongs"], 0, "Pipettes deliver measured liquid."),
        q("A beaker has a crack. What should happen?", ["Set it aside and report it", "Heat it gently", "Cover crack with tape", "Use it for pressure"], 0, "Damaged glass can fail."),
        q("Which instrument measures mass?", ["Balance", "Thermometer", "Burette", "Ruler"], 0, "Balances measure mass."),
        q("What should be checked before using glassware?", ["Cracks and chips", "Its color only", "The maker's logo", "Whether it is warm"], 0, "Damage raises breakage risk."),
        q("Why use tongs to move hot crucibles?", ["Reduce burn risk", "Measure volume", "Increase heat transfer", "Identify the sample"], 0, "Tongs keep hands away from heat."),
        q("Which item is suitable for holding a small evaporating sample?", ["Evaporating dish", "Volumetric flask", "Rubber stopper", "Test-tube brush"], 0, "The dish supports evaporation."),
        q("Why is a volumetric flask used?", ["Prepare one precise final volume", "Heat solids directly", "Measure mass", "Grind crystals"], 0, "Its calibration marks a set volume."),
        q("What is a ring stand used for?", ["Support apparatus securely", "Measure acidity", "Store waste", "Wash skin"], 0, "Clamps hold equipment on the stand."),
        q("A thermometer should be read how?", ["At eye level without touching vessel walls", "While submerged to its top", "After shaking it", "From across the room"], 0, "Correct placement improves readings.")
      ],
      "heat-safety": [
        q("Which direction should a heated test tube opening face?", ["Away from people", "Toward the student", "Toward a reagent shelf", "Straight upward at a face"], 0, "Hot liquid may eject."),
        q("Why can hot glass be especially dangerous?", ["It may look cool", "It always shatters immediately", "It changes into a chemical", "It is electrically charged"], 0, "Appearance may not reveal heat."),
        q("How should a beaker be moved after heating?", ["With appropriate tongs or protection", "With bare fingers", "By its liquid", "Using paper scraps"], 0, "Use heat-safe handling equipment."),
        q("What should be kept away from a burner flame?", ["Flammable solvents", "Ceramic mats", "Water baths", "Metal tongs"], 0, "Solvent vapors can ignite."),
        q("When should a burner be lit?", ["After setup and instructor directions", "Before reading the procedure", "Beside an open solvent bottle", "Without checking tubing"], 0, "Set up safely before ignition."),
        q("Why point a test tube away during heating?", ["Prevent hot contents striking someone", "Improve gas solubility", "Keep the glass cold", "Measure the flame"], 0, "Ejected contents can injure."),
        q("What should you do with a recently heated item?", ["Mark or treat it as hot", "Assume it cooled", "Place it on paper", "Touch it quickly"], 0, "Hot objects may remain hot."),
        q("Which surface should support a hot vessel?", ["Heat-resistant pad", "Plastic notebook", "Paper towel", "Wooden ruler"], 0, "Use a designated heat-safe surface."),
        q("What is a safer way to heat a volatile solvent?", ["Use approved indirect heating", "Place it over an open flame", "Seal it and boil", "Heat beside ignition sources"], 0, "Avoid igniting solvent vapor."),
        q("Why secure burner tubing before lighting?", ["Prevent leaks and tipping", "Increase oxygen content", "Cool the flame", "Measure gas volume"], 0, "Loose connections can leak gas.")
      ],
      waste: [
        q("Where should unknown chemical waste go?", ["Designated labeled waste container", "Regular trash", "A reagent bottle", "Any sink"], 0, "Use the specified waste stream."),
        q("Why should excess reagent not go back to stock?", ["It may contaminate the supply", "It becomes more concentrated", "It loses its label", "It cannot be measured"], 0, "Returned material can introduce impurities."),
        q("What must be checked before sink disposal?", ["Instructor's disposal directions", "Liquid color", "Container brand", "Room temperature"], 0, "Disposal depends on the chemical."),
        q("Where do broken glass pieces belong?", ["Marked glass-disposal bin", "Paper recycling", "Sink", "Open bench"], 0, "Use the glass-only container."),
        q("Why keep incompatible wastes separate?", ["They may react dangerously", "They weigh less together", "Labels are optional", "It changes their names"], 0, "Mixing waste can cause reactions."),
        q("What should be written on a waste bottle?", ["Required contents and hazards", "Student's favorite color", "Only today's date", "A guessed formula"], 0, "Waste identification supports safe handling."),
        q("How should a waste container be left after adding material?", ["Closed as directed", "Uncapped overnight", "Near a flame", "Without a label"], 0, "Closure limits exposure and spills."),
        q("Why is chemical waste not returned to its stock bottle?", ["Its composition may have changed", "It becomes sterile", "It has no mass", "It cannot evaporate"], 0, "Waste is not guaranteed pure."),
        q("What is the correct choice for contaminated paper towels?", ["Follow the lab's waste classification", "Always recycle them", "Put them in a pocket", "Rinse into sink"], 0, "Contamination determines disposal."),
        q("Who decides how special waste is handled?", ["Instructor or lab safety procedure", "The nearest student", "The waste color", "A random choice"], 0, "Follow trained guidance.")
      ],
      emergencies: [
        q("Where should emergency equipment locations be learned?", ["Before beginning the experiment", "After an accident", "Only during cleanup", "From a label color"], 0, "Know equipment before it is needed."),
        q("What should happen after an injury?", ["Notify the instructor immediately", "Wait until the next class", "Hide it", "Keep working"], 0, "Prompt response matters."),
        q("Why keep aisles clear?", ["Allow safe movement and evacuation", "Improve reaction yields", "Store backpacks", "Reduce solution volume"], 0, "Clear paths support emergency exit."),
        q("When should an eyewash be used?", ["After eye exposure as instructed", "To cool a hot beaker", "To rinse a table", "To measure pH"], 0, "Eyewashes flush exposed eyes."),
        q("What should a student do if an alarm sounds?", ["Follow evacuation directions", "Finish the measurement", "Collect all equipment", "Hide in a cabinet"], 0, "Leave promptly by the route."),
        q("Why never block a safety shower?", ["It must remain immediately accessible", "It stores chemicals", "It controls room humidity", "It measures water volume"], 0, "Access is essential during exposure."),
        q("Who should clean a significant chemical spill?", ["Trained personnel", "Any student with paper", "A visitor", "No one"], 0, "Spill response requires training."),
        q("What is the best response to an unexpected reaction?", ["Stop, step back, and seek help", "Add more reagent", "Lean over the vessel", "Seal a boiling container"], 0, "Avoid escalating an unknown hazard."),
        q("Why should incidents be documented?", ["Support follow-up and prevention", "Change the chemical identity", "Avoid instructor review", "Replace the procedure"], 0, "Records help prevent recurrence."),
        q("During evacuation, what should you take?", ["Only yourself and follow instructions", "Glassware and chemicals", "A sample of the spill", "A burning burner"], 0, "Do not delay evacuation.")
      ]
    },
    atoms: {
      particles: decodeSet([
        "Where are protons located?|nucleus|outer cloud|bonding shell|between atoms|0|Protons occupy the nucleus.",
        "Which particle has nearly one atomic mass unit?|proton|electron|photon|neutrino|0|Protons are nucleons.",
        "Which subatomic particle is neutral?|neutron|proton|electron|cation|0|Neutrons carry no charge.",
        "Which particle has the smallest mass?|electron|proton|neutron|alpha particle|0|Electrons are much lighter.",
        "What surrounds the nucleus?|electron cloud|proton shell|neutron cloud|atomic core|0|Electrons occupy surrounding regions.",
        "Why is most atomic mass nuclear?|Nucleons are massive|Electrons dominate mass|Cloud contains protons|Nucleus is largest|0|Protons and neutrons carry mass.",
        "A neutral carbon atom has how many protons?|6|12|8|14|0|Carbon's atomic number is six.",
        "Which particle determines positive nuclear charge?|proton|neutron|electron|molecule|0|Protons are positively charged.",
        "A neutron differs from a proton by its charge:|neutral, not positive|negative|double positive|electron-like|0|Neutrons have zero charge.",
        "Which model region contains electrons?|cloud around nucleus|nucleus only|proton core|neutron layer|0|Electrons occupy the surrounding cloud."
      ]),
      identity: decodeSet([
        "Atomic number equals the number of what?|protons|neutrons|shells|isotopes|0|Proton count defines Z.",
        "An isotope changes which nuclear count?|neutrons|protons|electron charge|element symbol|0|Isotopes vary in neutrons.",
        "Carbon-14 has how many neutrons?|8|6|14|20|0|14 minus 6 equals 8.",
        "Two isotopes of oxygen must share what?|proton count|mass number|neutron count|atomic mass|0|Both remain oxygen.",
        "Mass number is the sum of which particles?|protons and neutrons|protons and electrons|electrons and neutrons|all shells|0|Mass number counts nucleons.",
        "An atom with 17 protons is which element?|chlorine|sulfur|argon|potassium|0|Seventeen protons identify chlorine.",
        "A neutral atom with Z=11 has how many electrons?|11|10|12|23|0|Neutrality equates electrons and protons.",
        "Which change makes an isotope heavier without changing element?|add neutrons|add protons|remove neutrons and protons|add electrons only|0|Neutron count changes mass number.",
        "If mass number is 31 and Z is 15, neutrons equal:|16|15|31|46|0|Subtract Z from mass number.",
        "Changing proton number changes an atom's:|element identity|isotope only|charge only|shell count only|0|Z defines the element."
      ]),
      nucleus: decodeSet([
        "What holds nucleons together in a stable nucleus?|strong nuclear force|gravity alone|ionic attraction|electron sharing|0|Strong force binds nucleons.",
        "Which nuclear particle contributes positive charge?|proton|neutron|electron|neutrino|0|Protons carry +1 charge.",
        "Why is a nucleus tiny compared with an atom?|electron cloud extends far|protons are hollow|neutrons repel all matter|nucleus is mostly gas|0|Atomic volume is mostly cloud space.",
        "Which isotope has six protons and eight neutrons?|carbon-14|carbon-12|nitrogen-14|oxygen-14|0|6 + 8 gives mass 14.",
        "What is a nucleon?|proton or neutron|electron or proton|any ion|an orbital|0|Protons and neutrons are nucleons.",
        "Which particle count stays fixed in ordinary ionization?|protons|electrons|net charge|valence shell count|0|Ionization changes electrons only.",
        "What makes a nucleus net positive?|more protons than neutrons|protons have charge|electrons inside|neutrons are positive|0|Protons provide nuclear charge.",
        "Where does nearly all atomic mass reside?|nucleus|outermost shell|chemical bond|empty space|0|Nucleons dominate atomic mass.",
        "A nucleus contains 8p and 8n. Its mass number is:|16|8|0|64|0|Add proton and neutron counts.",
        "Which is not a nucleon?|electron|proton|neutron|both proton and neutron|0|Electrons are outside the nucleus."
      ]),
      "electron-cloud": decodeSet([
        "Which particle occupies orbitals around the nucleus?|electron|proton|neutron|alpha particle|0|Electrons occupy orbitals.",
        "Why is a fixed circular electron path inaccurate?|electrons are described probabilistically|electrons are in nucleus|atoms have no electrons|paths contain neutrons|0|Quantum models use probability distributions.",
        "What does an orbital represent?|region of high electron probability|a proton track|a neutron shell|an atom's surface|0|Orbitals describe electron probability.",
        "How does electron mass compare with proton mass?|much smaller|slightly larger|equal|about ten times greater|0|Electrons are about 1/1836 as massive.",
        "Which particles chiefly control chemical bonding?|electrons|neutrons|protons alone|nucleons only|0|Bonding involves electrons.",
        "Where is an electron most likely found in an orbital?|probability-dense region|inside a proton|outside all space|in every nucleus|0|Orbital density maps likelihood.",
        "What charge does an electron carry?|negative|positive|neutral|variable nuclear charge|0|Electron charge is -1.",
        "What balances protons in a neutral atom?|electrons|neutrons|isotopes|molecules|0|Equal electron and proton counts neutralize.",
        "Do orbitals describe exact electron locations?|No, probability regions|Yes, fixed tracks|Only nuclei|Only bonds|0|Location is probabilistic.",
        "A cloud diagram mainly represents electron:|distribution|mass number|nuclear charge|neutron count|0|Clouds show electron distribution."
      ]),
      "isotope-mass": decodeSet([
        "Which isotope has greater mass: C-12 or C-14?|C-14|C-12|same mass|cannot compare|0|C-14 has two extra neutrons.",
        "A nuclide has 9p and 10n. Its mass number is:|19|9|10|1|0|Mass number is p plus n.",
        "What is the mass number of oxygen-18?|18|8|10|26|0|The isotope label gives mass number.",
        "Which pair are isotopes?|Cl-35 and Cl-37|Na-23 and Mg-23|C-14 and N-14|O-16 and F-19|0|Same element, different neutron counts.",
        "Average atomic mass uses what weighting?|isotope abundances|proton charge only|electron speed|period number|0|Abundances weight isotope masses.",
        "An isotope occurs 75% at 10u and 25% at 12u. Average is:|10.5u|11u|9.5u|22u|0|Weighted mean is 10.5u.",
        "Can isotopes differ in chemical element identity?|No, if proton count matches|Yes, by neutron count|Yes, by electron mass|Always|0|Element identity follows protons.",
        "What changes from carbon-12 to carbon-13?|one neutron|one proton|one electron in neutral atom|one shell|0|Only neutron number increases.",
        "A nuclide with 20p and 22n is labeled:|calcium-42|calcium-22|argon-42|potassium-42|0|Z=20 is calcium; A=42.",
        "Why is listed atomic mass often noninteger?|isotope-weighted average|fractional protons|partial neutrons|rounding of Z|0|Natural isotopes form a weighted mean."
      ]),
      "atomic-number": decodeSet([
        "Which element has Z=8?|oxygen|nitrogen|fluorine|neon|0|Oxygen contains eight protons.",
        "If an atom has 12 protons, its atomic number is:|12|6|24|0|0|Z equals proton count.",
        "Can two elements have the same atomic number?|No|Yes, if isotopes|Only as ions|Only in compounds|0|Each Z identifies one element.",
        "What does the periodic-table order track?|increasing proton count|increasing neutrons|electron shells only|atomic radius|0|Modern table is ordered by Z.",
        "A neutral atom has Z=16. Its electron count is:|16|15|17|32|0|Neutral atoms have equal p and e.",
        "Which atom is sulfur?|Z=16|Z=14|Z=18|Z=32|0|Sulfur's atomic number is 16.",
        "If Z changes from 6 to 7, element changes from:|carbon to nitrogen|nitrogen to carbon|carbon to oxygen|boron to carbon|0|Adjacent proton counts identify C and N.",
        "What remains identical across isotopes of an element?|atomic number|mass number|neutron count|average mass|0|All isotopes share Z.",
        "An ion's atomic number is based on its:|protons|electrons|charge|neutrons|0|Ionization does not change Z.",
        "Which notation gives proton number?|atomic number Z|mass number A|ionic charge|period number|0|Z denotes proton number."
      ]),
      "ions-vs-atoms": decodeSet([
        "A sodium atom forms Na+ by changing its:|electron count|proton count|neutron count|mass number|0|Na loses one electron.",
        "How many electrons does neutral magnesium have?|12|10|14|24|0|Mg has Z=12.",
        "An ion has 17p and 18e. Its charge is:|-1|+1|0|-35|0|One extra electron gives -1.",
        "What changes during ordinary ion formation?|electron number|element identity|proton number|nuclear composition|0|Ions form by electron transfer.",
        "A 2+ ion has how many fewer electrons than protons?|2|1|0|4|0|Charge equals p minus e.",
        "Which is a neutral species?|11p, 11e|11p, 10e|11p, 12e|10p, 11e|0|Equal charges cancel.",
        "Does forming Cl- change chlorine's isotope?|No|Yes, adds a neutron|Yes, adds a proton|Always|0|Electron gain leaves nucleus unchanged.",
        "What charge results from losing three electrons?|+3|-3|0|+1|0|Loss of negative charge is positive.",
        "An atom has 8p and 10e. It is:|O2-|O2+|neutral oxygen|F-|0|Two extra electrons give 2-.",
        "Which count distinguishes an ion from its neutral atom?|electron count|proton count|element name|nucleon identity|0|Ion charge comes from electron imbalance."
      ])
    }
  };
  Object.entries({
    "lab-safety": [
      ["measurements", "Measure and record data safely", "Good measurements start with the right glassware, a clear reading, and consistent units.", ["Read the bottom of the meniscus at eye level for most aqueous solutions.", "Record digits consistent with the instrument and always include units."], "A reading of 25.0 mL has three significant figures and shows the precision of the instrument.", [["Meniscus", "The curved surface of a liquid; read its lowest point for most aqueous solutions."], ["Calibration", "Checking an instrument against a known standard before use."], ["Tare", "Setting a balance to zero with the empty container so only sample mass is measured."]]]
    ],
    atoms: [
      ["average-mass", "Average atomic mass from isotopes", "The periodic table reports a weighted average of naturally occurring isotope masses.", ["Multiply each isotope mass by its fractional abundance and add the results.", "The most abundant isotope pulls the average closest to its mass."], "Chlorine is about 75% Cl-35 and 25% Cl-37, so its average atomic mass is about 35.5 u.", [["Average atomic mass", "The abundance-weighted average mass of an element's naturally occurring isotopes."], ["Isotope abundance", "The fraction or percentage of a sample made of a particular isotope."], ["Mass spectrometer", "An instrument that separates isotopes by mass-to-charge ratio and measures their abundances."]]]
    ],
    ions: [
      ["ionic-names", "Name ionic compounds", "Ionic names combine a cation name with an anion name and use Roman numerals when needed.", ["Name the cation first and the anion second; simple anions end in -ide.", "Use a Roman numeral for a metal that can form more than one charge."], "FeCl2 is iron(II) chloride because two Cl- ions balance one Fe2+ ion.", [["Binary ionic compound", "An ionic compound made of two elements, usually a metal and a nonmetal."], ["Roman numeral", "A number such as (II) used in a name to show a metal ion's charge."], ["Polyatomic ion", "A charged group of atoms that stays together as one unit in a formula."]]]
    ],
    "periodic-table": [
      ["periodic-trends", "Predict periodic trends", "Atomic size, ionization energy, and electronegativity follow useful patterns across the table.", ["Atomic radius generally decreases across a period and increases down a group.", "Ionization energy and electronegativity generally increase across a period and decrease down a group."], "Sodium is larger than chlorine because sodium has fewer protons pulling on the same number of shells.", [["Atomic radius", "A measure of the size of an atom, usually half the distance between neighboring nuclei."], ["Ionization energy", "The energy needed to remove one electron from a gaseous atom or ion."], ["Electronegativity", "A measure of how strongly an atom attracts shared electrons in a bond."]]]
    ]
  }).forEach(([lessonId, modules]) => { lessonContent[lessonId].modules.push(...modules); });
  Object.entries({
    "lab-safety": {
      measurements: decodeSet([
        "When reading a graduated cylinder containing water, where should you read the volume?|At the bottom of the meniscus at eye level|At the top of the meniscus from above|At the middle of the cylinder wall|At the bottom of the cylinder|0|Read the lowest point of the meniscus at eye level.",
        "Why do you tare a balance with the empty container on the pan?|To measure only the sample mass|To increase the maximum capacity|To change the balance sensitivity|To remove air from the sample|0|Taring sets the empty container to zero.",
        "Which measurement has three significant figures?|25.0 mL|25 mL|0.025 L|2.5 x 10^1 mL|0|The trailing zero in 25.0 is significant, giving three figures.",
        "A thermometer reads 21.5 C. What is the appropriate record?|21.5 C with its unit|21.5 only|An estimate of 20 C|21.5 with no unit|0|A measurement needs both a number and a unit.",
        "What is the main reason to repeat a measurement?|To check precision and spot random error|To change the true value|To avoid calibrating glassware|To make the result larger|0|Repeated trials help reveal precision and random error.",
        "A liquid meniscus curves upward in a glass tube. For many aqueous solutions, the reading uses:|The lowest point of the curve|The highest points at the glass wall|The empty space above the liquid|The top of the glass tube|0|Read the lowest point for most aqueous solutions.",
        "Which practice improves accuracy when using a volumetric flask?|Fill until the meniscus touches the calibration mark at eye level|Fill well above the mark and pour out excess|Hold the flask by its stopper|Warm the flask to expand the glass|0|The calibration mark defines the accurate volume at eye level.",
        "A balance displays 0.000 g before a weighing. What should you do first?|Place the empty container and tare|Add sample and subtract 0.000 g|Ignore the display|Shake the balance|0|Tare with the empty container before adding sample.",
        "Which glassware is best for delivering one fixed, precise volume of solution?|A volumetric pipette|A beaker|An Erlenmeyer flask|A test tube|0|A volumetric pipette is calibrated for one precise delivered volume.",
        "Why should you report units with every measured value?|Numbers alone do not show the size or scale of a measurement|Units change the number of significant figures|Units replace calibration|Units make the result exact|0|Units describe what the number measures."
      ])
    },
    atoms: {
      "average-mass": decodeSet([
        "Average atomic mass of an element depends on:|Isotope masses and relative abundances|The number of occupied shells|The color of the element|Only the most abundant isotope mass|0|Average atomic mass is an abundance-weighted average.",
        "Chlorine is about 75% Cl-35 and 25% Cl-37. Which isotope affects the average more?|Cl-35 because it is more abundant|Cl-37 because it has more neutrons|Both equally regardless of abundance|Neither; the average is always 35|0|The more abundant isotope has the larger weight.",
        "An element has isotopes of mass 10 u (20%) and 12 u (80%). What is its average atomic mass?|11.6 u|11.0 u|12.0 u|10.4 u|0|0.20 x 10 + 0.80 x 12 = 11.6 u.",
        "Why is average atomic mass often not a whole number?|It reflects a mixture of isotopes with different masses|Atoms contain fractional protons|Electrons add whole mass units|Neutrons have no mass|0|Different isotope masses produce a weighted average.",
        "What does a mass spectrometer measure?|Masses and relative abundances of isotopes|Temperature change during reactions|Bond angles in molecules|Solution pH|0|A mass spectrometer separates and measures isotopes by mass-to-charge ratio.",
        "An isotope has mass number 37 and atomic number 17. How many neutrons does it contain?|20|17|37|54|0|Neutrons equal 37 minus 17.",
        "If boron is 80% B-11 and 20% B-10, which average atomic mass is expected?|10.8 u|11.2 u|10.0 u|11.0 u|0|0.80 x 11 + 0.20 x 10 = 10.8 u.",
        "What is the approximate mass in atomic mass units of one proton?|1 u|0 u|12 u|1/1836 u|0|A proton has a mass of about 1 u.",
        "Two isotopes of an element are separated by mass. What stays the same for both?|Proton count|Neutron count|Mass number|Total number of nucleons|0|Isotopes share the same proton count.",
        "In nuclide notation with mass number 56 and atomic number 26, which mass number belongs to the nuclide?|56|26|30|82|0|The superscript is the mass number, 56."
      ])
    },
    ions: {
      "ionic-names": decodeSet([
        "What is the name of the ionic compound FeCl2?|Iron(II) chloride|Iron(III) chloride|Diiron chloride|Iron chlorine|0|Two Cl- ions balance one Fe2+ ion.",
        "Which formula matches copper(II) sulfate?|CuSO4|Cu2SO4|Cu(SO4)2|Cu2(SO4)3|0|Cu2+ balances one SO4^2- ion.",
        "When is a Roman numeral needed in an ionic compound name?|When the metal can form more than one cation charge|For every metal in a formula|Only for Group 1 metals|Only when the compound contains oxygen|0|Roman numerals distinguish variable metal charges.",
        "What is the name of Mg(NO3)2?|Magnesium nitrate|Magnesium nitrite|Magnesium(II) nitrate|Dimagnesium dinitrate|0|Magnesium is Mg2+ and nitrate is NO3-.",
        "Which formula represents calcium phosphate?|Ca3(PO4)2|Ca2(PO4)3|CaPO4|Ca3PO4|0|Three Ca2+ ions balance two PO4^3- ions.",
        "Why is sodium chloride written without a prefix such as mono?|Ionic naming does not use Greek count prefixes in the usual school convention|Sodium always has two atoms|Chloride cannot form ions|The formula contains a polyatomic ion|0|Greek prefixes are used for molecular compounds.",
        "What is the name of N2O5 using prefix naming?|Dinitrogen pentoxide|Nitrogen(V) oxide|Dinitrogen oxide|Nitrogen pentoxide|0|Two nitrogen atoms and five oxygen atoms use di- and penta-.",
        "Which compound is named aluminum oxide?|Al2O3|AlO2|Al3O2|AlO|0|Two Al3+ ions balance three O2- ions.",
        "A compound contains K+ and MnO4-. What is its formula?|KMnO4|K2MnO4|K(MnO4)2|KMnO3|0|One K+ balances one MnO4- ion.",
        "What does the suffix -ide usually indicate in an ionic compound name?|A simple binary anion|A polyatomic ion with oxygen|A positive cation|An acid with hydrogen|0|Simple anions such as chloride and oxide end in -ide."
      ])
    },
    "periodic-table": {
      "periodic-trends": decodeSet([
        "How does atomic radius generally change as you move down Group 1?|It increases because more occupied shells are added|It decreases because nuclear charge rises|It stays exactly constant|It becomes zero|0|Adding shells places outer electrons farther from the nucleus.",
        "How does atomic radius generally change across a period from left to right?|It decreases as effective nuclear attraction increases|It increases as protons decrease|It stays the same|It increases then becomes zero|0|More protons pull the electron cloud inward.",
        "Which atom has the larger atomic radius: Na or Cl?|Na|Cl|They are equal|Cannot be compared|0|Sodium is farther left in Period 3, so it is larger.",
        "What is ionization energy?|The energy needed to remove an electron from a gaseous atom or ion|The energy released when a bond forms|The energy needed to melt a solid|The energy of a photon emitted by a flame|0|Ionization energy removes an electron from a gaseous species.",
        "How does first ionization energy generally change across a period?|It increases|It decreases steadily|It stays constant|It drops to zero at Group 18|0|Increasing nuclear attraction makes electrons harder to remove.",
        "Which element generally has the highest electronegativity?|Fluorine|Lithium|Sodium|Argon|0|Fluorine lies at the top right and attracts shared electrons strongly.",
        "Electronegativity generally decreases as you:|Move down a group|Move from left to right across a period|Move toward the upper right corner|Move from metals to nonmetals across Period 2|0|Larger atoms hold shared electrons less tightly.",
        "Which property best explains why potassium is more reactive than lithium with water?|Potassium loses its outer electron more easily|Potassium has a smaller atomic radius|Lithium has more valence electrons|Potassium is a nonmetal|0|Lower ionization energy makes the outer electron easier to lose.",
        "Which family has the lowest first ionization energies?|Alkali metals in Group 1|Noble gases in Group 18|Halogens in Group 17|Nonmetals in the upper right|0|Group 1 metals hold their single valence electron loosely.",
        "Which element is expected to be the best electrical conductor?|Copper|Sulfur|Neon|Chlorine|0|Copper is a metal with mobile delocalized electrons."
      ])
    }
  }).forEach(([lessonId, sets]) => { Object.assign(authoredQuestionSets[lessonId], sets); });
  Object.entries({
    "bohr-model": [
      ["electron-config", "Write electron configurations", "Electron configurations show which subshells hold an atom's electrons.", ["Fill lower-energy orbitals before higher-energy ones.", "Use the Pauli exclusion principle and Hund's rule to place electrons correctly."], "Carbon has six electrons: 1s² 2s² 2p².", [["Electron configuration", "A notation showing the occupied orbitals and electron counts of an atom or ion."], ["Ground state", "The lowest-energy arrangement of electrons in an atom."], ["Hund's rule", "Electrons fill degenerate orbitals singly with parallel spins before pairing."]]]
    ],
    "lewis-diagrams": [
      ["resonance-charge", "Use formal charge and resonance", "Formal charge helps choose the most stable Lewis structure from valid electron arrangements.", ["Calculate formal charge as valence electrons minus nonbonding electrons minus half of bonding electrons.", "Prefer structures with formal charges near zero and negative charge on more electronegative atoms."], "In ozone, the central oxygen has formal charge +1 while one terminal oxygen has -1 and the other has 0.", [["Formal charge", "A bookkeeping charge assigned to an atom in a Lewis structure based on its electrons."], ["Resonance structure", "One of several valid electron-dot structures that differ only in electron placement."], ["Resonance hybrid", "The weighted combination of resonance structures that represents the real molecule."]]]
    ],
    bonding: [
      ["intermolecular-attractions", "Compare intermolecular forces", "Attractions between particles help explain boiling points, vapor pressure, and solubility.", ["London dispersion forces act between all particles and grow with polarizability.", "Hydrogen bonding occurs when H bonded to N, O, or F is attracted to a lone pair on N, O, or F."], "HF forms hydrogen bonds and boils higher than HCl, even though HCl has a larger molar mass.", [["London dispersion force", "A temporary attraction caused by shifting electron clouds in all atoms and molecules."], ["Dipole-dipole attraction", "An attraction between the partial charges of polar molecules."], ["Hydrogen bond", "A strong intermolecular attraction between H bonded to N, O, or F and a lone pair on another N, O, or F."]]]
    ],
    "molecular-shapes": [
      ["molecular-polarity", "Determine molecular polarity", "Bond polarity and molecular shape together decide whether a molecule has a net dipole.", ["Individual bond dipoles are vectors that point toward the more electronegative atom.", "Symmetric shapes can cancel equal bond dipoles and make the molecule nonpolar."], "CO2 is linear and nonpolar, while bent SO2 has dipoles that do not cancel and is polar.", [["Bond dipole", "The separation of partial charge along a single polar bond."], ["Net dipole", "The vector sum of all bond dipoles in a molecule."], ["Polar molecule", "A molecule with a nonzero net dipole because of polar bonds and asymmetric shape."]]]
    ]
  }).forEach(([lessonId, modules]) => { lessonContent[lessonId].modules.push(...modules); });
  Object.entries({
    "bohr-model": {
      "electron-config": decodeSet([
        "What is the ground-state electron configuration of carbon (Z = 6)?|1s² 2s² 2p²|1s² 2s² 2p⁴|1s² 2s³ 2p¹|1s² 2p⁶|0|Carbon has six electrons: two in 1s, two in 2s, and two in 2p.",
        "Which rule says an orbital holds at most two electrons with opposite spins?|Pauli exclusion principle|Hund's rule|Aufbau principle|Le Châtelier's principle|0|The Pauli exclusion principle limits each orbital to two opposite-spin electrons.",
        "According to Hund's rule, electrons in degenerate orbitals first:|Occupy separate orbitals with parallel spins|Pair in one orbital immediately|Enter the nucleus|Skip the 2s orbital|0|Electrons spread across degenerate orbitals before pairing.",
        "What does the Aufbau principle describe?|Filling lower-energy orbitals before higher-energy ones|Removing electrons from the nucleus|Splitting water into hydrogen and oxygen|Changing the number of protons in an atom|0|Electrons occupy lower-energy orbitals first.",
        "How many electrons can a single 2p orbital hold?|2|1|6|8|0|Each orbital holds up to two electrons.",
        "How many orbitals are in a p subshell?|3|1|2|5|0|A p subshell has px, py, and pz orbitals.",
        "What is the electron configuration of Na+ (10 electrons)?|1s² 2s² 2p⁶|1s² 2s² 2p⁶ 3s¹|1s² 2s² 2p⁵|1s² 2s² 2p⁶ 3s²|0|Na+ has lost its 3s electron and matches neon.",
        "An element has configuration 1s² 2s² 2p⁶ 3s² 3p³. Which element is it?|Phosphorus|Nitrogen|Arsenic|Aluminum|0|Fifteen electrons identify phosphorus.",
        "Why do 4s and 3d orbitals fill in an order that can surprise beginners?|The 4s subshell is slightly lower in energy before 3d fills in many atoms|4s has fewer orbitals than 3d|3d cannot hold electrons in neutral atoms|Only one electron can occupy 4s|0|The 4s orbital fills before 3d in many neutral atoms.",
        "Which configuration is an excited state of a neutral oxygen atom (8 electrons)?|1s² 2s² 2p³ 3s¹|1s² 2s² 2p⁴|1s² 2s² 2p⁶|1s² 2s² 2p³|0|One 2p electron has moved up to 3s while total electrons remain eight."
      ])
    },
    "lewis-diagrams": {
      "resonance-charge": decodeSet([
        "How is formal charge calculated for an atom in a Lewis structure?|Valence electrons minus nonbonding electrons minus half the bonding electrons|Mass number minus atomic number|Protons plus electrons minus neutrons|Total valence electrons divided by the number of atoms|0|Formal charge compares assigned electrons with valence electrons.",
        "What is the formal charge on the central oxygen in O3 with one single bond, one double bond, and one lone pair?|+1|0|-1|+2|0|Six valence electrons minus two nonbonding minus three bonding electrons gives +1.",
        "What is a resonance structure?|One of multiple valid Lewis structures that differ only in electron placement|A structure with extra neutrons in the nucleus|A bond that has been broken completely|A diagram showing only protons|0|Resonance structures move electrons without moving atoms.",
        "In formal-charge calculation, how many bonding electrons are assigned to each bonded atom?|Half of the shared bonding electrons|Both electrons from each shared pair|No bonding electrons|All bonding electrons on the central atom only|0|Shared bonding electrons are split equally in formal-charge bookkeeping.",
        "Which resonance contributor is usually preferred?|One with formal charges closest to zero and negative charge on the more electronegative atom|One with the most formal charges|One with a positive charge on the most electronegative atom|One that omits lone pairs|0|Smaller formal charges give a more important contributor.",
        "What is the formal charge on nitrogen in NH4+ if it has four single bonds and no lone pairs?|+1|0|-1|+4|0|Five valence electrons minus four assigned bonding electrons gives +1.",
        "What is the formal charge on an oxygen in O2 with a double bond and two lone pairs?|0|+1|-1|+2|0|Six valence electrons minus four nonbonding minus two bonding gives 0.",
        "Why does CO2 have two double bonds rather than one single and one triple bond in its preferred structure?|Two double bonds give zero formal charges on carbon and both oxygens|Single and triple bonds cannot use all electrons|Oxygen can never form a triple bond|Carbon must have a lone pair|0|Two double bonds give the lowest formal charges.",
        "In the nitrate ion, NO3-, how many resonance structures are commonly drawn?|3|1|2|4|0|The double bond can be placed on any of three oxygen atoms.",
        "A Lewis structure has a total of 24 valence electrons. Which statement accounts for all of them?|All bonding pairs and lone pairs together total 12 electron pairs|Only the lone pairs total 12 pairs|Only the bonds total 24 pairs|Each atom shows 24 electrons|0|Twenty-four electrons equal twelve pairs when bonds and lone pairs are added."
      ])
    },
    bonding: {
      "intermolecular-attractions": decodeSet([
        "Which intermolecular force is present in all atoms and molecules?|London dispersion forces|Hydrogen bonding|Ion-dipole forces|Covalent bonding|0|Temporary electron shifts create dispersion forces in all particles.",
        "When does hydrogen bonding occur between molecules?|H bonded to N, O, or F is attracted to a lone pair on N, O, or F|H is bonded to carbon in any alkane|Two metal atoms share electrons|A molecule has only nonpolar bonds|0|Hydrogen bonding needs H attached to N, O, or F and a lone pair on N, O, or F.",
        "Which substance has the strongest hydrogen bonding between its molecules?|HF|CH4|H2|CO2|0|HF has hydrogen bonded to fluorine, giving strong hydrogen bonds.",
        "How do London dispersion forces change with polarizability?|They generally get stronger as polarizability increases|They disappear in larger atoms|They only act in ionic solids|They decrease when electrons increase|0|Larger, more polarizable electron clouds create stronger dispersion forces.",
        "Why does ice float on liquid water?|Hydrogen-bonded water molecules form an open lattice in ice that is less dense than liquid|Ice molecules have smaller mass than liquid water|Liquid water has no hydrogen bonds|Ice contains air bubbles that lower its mass|0|The open hydrogen-bonded lattice makes ice less dense than liquid water.",
        "Which pair of molecules experiences dipole-dipole attractions?|HCl and HCl|CH4 and CH4|He and He|NaCl solid and NaCl solid|0|HCl molecules are polar and attract one another by dipole-dipole forces.",
        "Which property generally increases when intermolecular forces become stronger?|Boiling point|Vapor pressure|Volatility|Gas density at fixed mass|0|Stronger attractions require more energy to separate particles.",
        "Why does NH3 have a higher boiling point than PH3?|NH3 molecules form hydrogen bonds while PH3 does not|PH3 is ionic|NH3 has a much larger molar mass|PH3 has no electrons|0|NH3 forms hydrogen bonds; PH3 has weaker intermolecular attractions.",
        "What is an ion-dipole attraction?|Attraction between an ion and the partial charge of a polar molecule|Attraction between two neutral nonpolar atoms|A covalent bond inside a polyatomic ion|Repulsion between two cations|0|Ions attract the partial opposite charge on polar molecules.",
        "Which statement correctly separates intramolecular and intermolecular forces?|Intramolecular bonds hold atoms inside a molecule; intermolecular forces attract separate molecules|Both terms mean the same thing|Intermolecular forces are covalent bonds inside a molecule|Intramolecular forces only exist between ions in water|0|Intramolecular forces are within a molecule; intermolecular forces are between molecules."
      ])
    },
    "molecular-shapes": {
      "molecular-polarity": decodeSet([
        "A molecule with polar bonds can be nonpolar overall when:|Its bond dipoles cancel because of symmetric shape|It has no lone pairs anywhere|Its atoms have equal masses|It contains no electrons|0|Symmetric arrangement can cancel equal bond dipoles.",
        "Which molecule is polar?|H2O|CO2|CCl4|BF3|0|Bent water has two O-H dipoles that do not cancel.",
        "Why is CCl4 nonpolar?|Its four equal C-Cl bond dipoles cancel in a tetrahedral arrangement|C-Cl bonds are nonpolar|Carbon has a lone pair|Chlorine is less electronegative than carbon|0|The tetrahedral arrangement cancels the four equal bond dipoles.",
        "What is a bond dipole?|A separation of partial charge along a polar bond|A shared electron pair in a nonpolar bond|A lone pair on the central atom|The total number of valence electrons|0|A polar bond has partial charges that form a dipole.",
        "Which molecule has a net dipole because its shape is bent?|SO2|CO2|CCl4|BF3|0|Bent SO2 has bond dipoles that do not cancel.",
        "How does the electronegativity difference between bonded atoms affect bond polarity?|A larger difference usually gives a more polar bond|A larger difference gives a nonpolar bond|Difference has no effect on polarity|Only molar mass affects polarity|0|Larger electronegativity differences pull shared electrons more unevenly.",
        "Which molecule has a tetrahedral shape and is polar?|CHCl3|CCl4|CO2|BF3|0|CHCl3 is tetrahedral but its C-H and C-Cl dipoles do not cancel.",
        "What does the vector arrow in a dipole diagram show?|The direction from the partially positive end toward the partially negative end|The direction of electron loss from the nucleus|The number of lone pairs|The bond length in picometers|0|Dipole arrows point toward the more electronegative, partially negative end.",
        "Why is SO2 polar while CO2 is nonpolar?|SO2 is bent and its dipoles do not cancel; CO2 is linear and its dipoles cancel|SO2 has nonpolar bonds while CO2 has polar bonds|CO2 has a lone pair on carbon|SO2 has equal bond dipoles that cancel|0|Bent SO2 has a net dipole; linear CO2 cancels its two equal dipoles.",
        "Which statement about a molecule with no lone pairs on its central atom is usually true?|Its molecular shape equals its electron-domain geometry|It must be polar|It must be linear|It cannot have polar bonds|0|Without lone pairs, atom positions match the electron-domain geometry."
      ])
    }
  }).forEach(([lessonId, sets]) => { Object.assign(authoredQuestionSets[lessonId], sets); });
  Object.entries({
    properties: [
      ["phase-changes", "Explain phase changes", "Phase changes rearrange particles while the chemical identity stays the same.", ["Melting, vaporization, and sublimation absorb energy.", "Temperature stays constant during a pure phase change at constant pressure."], "Dry ice sublimates directly from solid carbon dioxide to gas at normal pressure.", [["Sublimation", "The change of a solid directly into a gas."], ["Vaporization", "The change of a liquid into a gas."], ["Vapor pressure", "The pressure exerted by a vapor in equilibrium with its liquid at a given temperature."]]]
    ],
    "chemical-reactions": [
      ["reaction-patterns", "Classify reaction types", "Recognizing reaction patterns helps predict products and write balanced equations.", ["Combustion of a hydrocarbon in excess oxygen forms carbon dioxide and water.", "In double replacement reactions, swapping ions can form a precipitate, gas, or water."], "AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq) is a double replacement reaction that forms a precipitate.", [["Synthesis reaction", "A reaction in which two or more substances combine to form one product."], ["Decomposition reaction", "A reaction in which one compound breaks into two or more simpler substances."], ["Combustion", "A reaction with oxygen that often releases heat and light."]]]
    ],
    stoichiometry: [
      ["empirical-formulas", "Find empirical and molecular formulas", "Percent composition leads to the simplest atom ratio and then the molecular formula.", ["Convert percent composition to moles, then divide by the smallest mole value.", "Divide the molar mass by the empirical formula mass to find the molecular multiplier."], "A compound with empirical formula CH2O and molar mass 180 g/mol has molecular formula C6H12O6.", [["Empirical formula", "The simplest whole-number ratio of atoms in a compound."], ["Molecular formula", "The actual number of atoms of each element in one molecule."], ["Percent composition", "The percentage by mass of each element in a compound."]]]
    ],
    solutions: [
      ["net-ionic", "Write net ionic equations", "Net ionic equations show only the ions that change during a reaction.", ["Cancel spectator ions that appear unchanged on both sides.", "Write insoluble solids, gases, and weak electrolytes as whole formulas."], "In AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq), the net ionic equation is Ag+(aq) + Cl-(aq) -> AgCl(s).", [["Spectator ion", "An ion that remains dissolved and unchanged in a reaction."], ["Net ionic equation", "An equation showing only the species that actually react or form."], ["Precipitate", "An insoluble solid that forms from ions in solution."]]]
    ]
  }).forEach(([lessonId, modules]) => { lessonContent[lessonId].modules.push(...modules); });
  Object.entries({
    properties: {
      "phase-changes": decodeSet([
        "What happens to temperature while a pure substance melts at constant pressure?|It stays constant while solid and liquid coexist|It rises steadily throughout melting|It drops to zero|It doubles at the melting point|0|Temperature stays constant during a pure phase change at constant pressure.",
        "What is sublimation?|A solid changing directly to a gas|A gas changing directly to a solid|A liquid changing to a solid|A solid changing to a liquid|0|Sublimation is solid to gas without passing through liquid.",
        "What is vaporization?|A liquid changing to a gas|A gas changing to a liquid|A solid changing to a gas|A liquid changing to a solid|0|Vaporization changes liquid into gas.",
        "What is condensation?|A gas changing to a liquid|A liquid changing to a gas|A solid changing to a liquid|A liquid changing to a solid|0|Condensation changes gas into liquid.",
        "Which process requires energy input from the surroundings?|Evaporation of liquid water|Freezing of water|Condensation of steam|Deposition of frost|0|Evaporation is endothermic and absorbs energy.",
        "During a phase change at constant pressure, added energy mainly changes:|Particle spacing and intermolecular attractions|The number of protons in each atom|The identity of the element|The charge of the nucleus|0|Phase-change energy changes intermolecular spacing, not element identity.",
        "How does increasing pressure generally affect the boiling point of a liquid?|It raises the boiling point because a higher vapor pressure is needed|It lowers the boiling point to room temperature|It has no effect at any pressure|It turns the liquid into a solid immediately|0|Higher pressure requires a higher vapor pressure, which means a higher boiling point.",
        "What is a phase diagram used to show?|The stable phase at different temperatures and pressures|Only the molar mass of a substance|The number of electrons in each shell|The rate of a chemical reaction|0|A phase diagram maps phase regions against temperature and pressure.",
        "Dry ice becomes carbon dioxide gas without melting at normal pressure. This is:|Sublimation|Condensation|Freezing|Deposition|0|Solid to gas directly is sublimation.",
        "Which phase has particles close together but able to move past one another?|Liquid|Solid|Gas|Plasma|0|Liquid particles are close but mobile."
      ])
    },
    "chemical-reactions": {
      "reaction-patterns": decodeSet([
        "What type of reaction is 2H2 + O2 -> 2H2O?|Synthesis|Decomposition|Single replacement|Double replacement|0|Two reactants combine into one product.",
        "What type of reaction is CaCO3 -> CaO + CO2?|Decomposition|Synthesis|Combustion|Single replacement|0|One compound breaks into two products.",
        "What type of reaction is Zn + CuSO4 -> ZnSO4 + Cu?|Single replacement|Double replacement|Synthesis|Decomposition|0|Zinc replaces copper in the compound.",
        "What type of reaction is AgNO3 + NaCl -> AgCl + NaNO3?|Double replacement|Combustion|Single replacement|Synthesis|0|Two compounds exchange ions.",
        "What is produced when a hydrocarbon burns completely in excess oxygen?|Carbon dioxide and water|Only carbon and hydrogen gas|Nitrogen and ammonia|Sodium chloride and water|0|Complete combustion forms CO2 and H2O.",
        "In a double replacement reaction in aqueous solution, a solid that forms from two soluble reactants is called a:|Precipitate|Catalyst|Reactant|Subscript|0|An insoluble solid formed in solution is a precipitate.",
        "What type of reaction is CH4 + 2O2 -> CO2 + 2H2O?|Combustion|Decomposition|Single replacement|Double replacement|0|Methane burns in oxygen to form carbon dioxide and water.",
        "Which observation is evidence that a chemical reaction may have occurred?|A new gas forms and the color changes|A solid is cut into smaller pieces|Water boils into steam|Sugar dissolves in water|0|New gas formation and color change suggest new substances.",
        "What is the general pattern for a single replacement reaction?|One element replaces another element in a compound|Two compounds swap ions|One compound splits into two products|Two elements combine into one compound|0|An element takes the place of another in a compound.",
        "Which reaction is a neutralization?|Acid plus base forming water and a salt|Metal plus acid forming hydrogen gas|Hydrocarbon plus oxygen forming carbon dioxide and water|A solid splitting into two products|0|Acid-base neutralization produces water and a salt."
      ])
    },
    stoichiometry: {
      "empirical-formulas": decodeSet([
        "What is an empirical formula?|The simplest whole-number ratio of atoms in a compound|The actual number of atoms in each molecule|The mass of one mole of a compound|A formula that shows only metals|0|Empirical formulas show the simplest atom ratio.",
        "A compound is 40% carbon, 6.7% hydrogen, and 53.3% oxygen by mass. Which empirical formula fits?|CH2O|C2H4O2|CHO|C2H6O|0|Mole ratios are 3.33 : 6.7 : 3.33, which simplifies to 1 : 2 : 1.",
        "What is the molecular formula if the empirical formula is CH2O and the molar mass is 180 g/mol?|C6H12O6|C3H6O3|C2H4O2|CH2O|0|The empirical mass is 30 g/mol, so the multiplier is 180 divided by 30, or 6.",
        "How do you find percent composition of an element in a compound?|Divide the element's total mass in one mole by the molar mass of the compound and multiply by 100|Divide the atomic number by the molecular mass|Multiply the number of atoms by 100|Subtract the element's molar mass from the compound's molar mass|0|Percent composition compares element mass with total molar mass.",
        "What is the percent by mass of oxygen in water, H2O? Use H = 1.0 and O = 16.0 g/mol.|88.9%|11.1%|50.0%|16.0%|0|16.0 divided by 18.0 times 100 is 88.9%.",
        "A 0.500 mol sample of a gas has mass 22.0 g. What is its molar mass?|44.0 g/mol|11.0 g/mol|22.0 g/mol|0.0227 g/mol|0|Molar mass is 22.0 g divided by 0.500 mol.",
        "Why can two different compounds have the same empirical formula?|They share the same simplest atom ratio but different molecular atom totals|They must have different elements|Empirical formulas never show element ratios|They have the same number of neutrons|0|Different molecular formulas can reduce to the same ratio.",
        "If a compound's empirical formula is NO2 and its molar mass is 92 g/mol, what is its molecular formula?|N2O4|NO2|N2O2|NO4|0|NO2 has mass 46 g/mol, and 92 divided by 46 is 2.",
        "How many moles are in 36.0 g of water (molar mass 18.0 g/mol)?|2.00 mol|0.500 mol|18.0 mol|36.0 mol|0|Divide 36.0 g by 18.0 g/mol.",
        "Which conversion follows the correct stoichiometry pathway from grams of reactant A to grams of product B?|Grams A -> moles A -> moles B -> grams B|Grams A -> grams B directly with no ratio|Moles A -> grams A -> grams B|Grams A -> molar mass B -> moles B|0|Convert to moles, use the mole ratio, then convert to grams."
      ])
    },
    solutions: {
      "net-ionic": decodeSet([
        "What is a spectator ion in a precipitation reaction?|An ion that appears on both sides of the complete ionic equation unchanged|An ion that forms the precipitate|A water molecule produced by neutralization|An ion that gains electrons at the cathode|0|Spectator ions do not change during the reaction.",
        "Which is the net ionic equation for Ag+ + Cl- -> AgCl(s)?|Ag+(aq) + Cl-(aq) -> AgCl(s)|Ag+(aq) + NO3-(aq) -> AgNO3(s)|Na+(aq) + Cl-(aq) -> NaCl(s)|AgCl(s) -> Ag+(aq) + Cl-(aq)|0|Only the ions forming the precipitate appear in the net ionic equation.",
        "Why are Na+ and NO3- omitted from the net ionic equation for AgNO3 + NaCl?|They remain dissolved and unchanged on both sides|They form a solid precipitate|They react to form water|They are not ions in solution|0|Sodium and nitrate are spectator ions.",
        "Which reactants could produce a precipitate of BaSO4?|BaCl2(aq) and Na2SO4(aq)|NaCl(aq) and KNO3(aq)|HCl(aq) and NaOH(aq)|CH4(g) and O2(g)|0|Barium ions and sulfate ions form insoluble BaSO4.",
        "What does (aq) indicate after a formula in an ionic equation?|The substance is dissolved in water|The substance is a solid crystal|The substance is a pure gas|The substance is pure liquid metal|0|aq means aqueous, dissolved in water.",
        "In a complete ionic equation, soluble strong electrolytes are written as:|Separate ions|Neutral molecules only|Solids only|Protons only|0|Soluble strong electrolytes dissociate into ions.",
        "Which pair of aqueous ions stays together as a solid precipitate?|Ca2+ and CO3^2-|Na+ and Cl-|K+ and NO3-|Na+ and NO3-|0|Calcium carbonate is insoluble in water.",
        "What is a precipitate?|An insoluble solid that forms from ions in solution|A gas released from a liquid|A soluble salt that remains dissolved|A neutral water molecule|0|A precipitate is an insoluble solid formed in solution.",
        "In the complete ionic equation for BaCl2(aq) + Na2SO4(aq) -> BaSO4(s) + 2NaCl(aq), how many ions appear on the product side?|4|2|3|6|0|Two Na+ and two Cl- ions appear; BaSO4 is a solid.",
        "If no precipitate, gas, or weak electrolyte forms when two aqueous salt solutions are mixed, the net ionic equation is often:|No reaction; all ions remain spectators|The formation of water|A combustion reaction|A synthesis reaction of metals|0|With no driving force, the ions remain spectators in solution."
      ])
    }
  }).forEach(([lessonId, sets]) => { Object.assign(authoredQuestionSets[lessonId], sets); });
  Object.entries({
    "acids-bases": [
      ["titration-curves", "Read titration curves", "A titration curve tracks pH as titrant is added and reveals equivalence and buffer regions.", ["The equivalence point occurs at the stoichiometric ratio of acid and base.", "The half-equivalence point of a weak acid titration occurs near pH = pKa."], "A weak acid titrated with a strong base has an equivalence point above pH 7 because its conjugate base is basic.", [["Titrant", "The solution of known concentration added during a titration."], ["Analyte", "The solution being measured or analyzed in a titration."], ["Equivalence point", "The point where the added titrant is in the stoichiometric ratio with the analyte."], ["Endpoint", "The point where the indicator changes color in a titration."]]]
    ],
    equilibrium: [
      ["solubility-equilibrium", "Use solubility equilibria", "Slightly soluble salts establish an equilibrium between solid and dissolved ions.", ["Ksp is the equilibrium constant for dissolving a sparingly soluble solid.", "The common-ion effect lowers solubility when a shared ion is added."], "For AgCl(s) <=> Ag+(aq) + Cl-(aq), Ksp = [Ag+][Cl-] and molar solubility in pure water is about 1.3 x 10^-5 M.", [["Solubility product (Ksp)", "The equilibrium constant for the dissolution of a sparingly soluble ionic solid."], ["Molar solubility", "The number of moles of a solid that dissolve per liter of saturated solution."], ["Common-ion effect", "The decrease in solubility caused by adding an ion already present in the equilibrium."]]]
    ],
    kinetics: [
      ["energy-profiles", "Interpret energy profiles", "Reaction energy profiles show the activation barrier and the energy change between reactants and products.", ["The peak represents the transition state at the top of the activation barrier.", "A catalyst lowers activation energy without changing the overall enthalpy change."], "A catalyzed pathway has a lower peak on the energy profile but the same reactant and product energies.", [["Transition state", "The high-energy arrangement of atoms at the top of the activation barrier."], ["Reaction intermediate", "A species formed in one step and consumed in a later step of a mechanism."], ["Energy profile", "A diagram showing potential energy along the reaction pathway."]]]
    ],
    thermochemistry: [
      ["hess-law", "Apply Hess's law", "Hess's law lets you add known enthalpy changes to find an unknown overall change.", ["If a reaction is reversed, change the sign of its enthalpy change.", "If an equation is multiplied by a factor, multiply its enthalpy change by the same factor."], "Reversing a step with enthalpy change +30 kJ gives -30 kJ for that step in the new path.", [["Hess's law", "The overall enthalpy change equals the sum of enthalpy changes for any pathway between the same states."], ["Standard enthalpy of formation", "The enthalpy change when one mole of a compound forms from elements in their standard states."], ["State function", "A property that depends only on the current state, not on the path taken."]]]
    ]
  }).forEach(([lessonId, modules]) => { lessonContent[lessonId].modules.push(...modules); });
  Object.entries({
    "acids-bases": {
      "titration-curves": decodeSet([
        "In an acid-base titration, what is the analyte?|The solution whose concentration or amount is being determined|The solution of known concentration added from the burette|The color indicator|The stopper on the flask|0|The analyte is the solution being analyzed.",
        "What is the equivalence point of a titration?|The point where the added titrant is in the stoichiometric ratio with the analyte|The point where the indicator changes color|The point where pH equals 7 exactly|The point where the burette becomes empty|0|Equivalence is defined by the stoichiometric ratio.",
        "Why does phenolphthalein change from colorless to pink near pH 8-10?|Its color depends on the pH around its transition interval|It reacts with all acids to form gas|It is a strong acid|It removes water from the solution|0|Indicators change color over a characteristic pH range.",
        "What is the endpoint of a titration?|The point where the indicator's color change is observed|The point where all glassware is rinsed|The point where the acid is heated|The point where the solution freezes|0|Endpoint is the observed color change.",
        "A weak acid is titrated with a strong base. At the equivalence point, the pH is usually:|Above 7 because the conjugate base is basic|Exactly 7.00|Below 7 because the acid remains|Zero|0|The conjugate base reacts with water to produce OH-.",
        "At the half-equivalence point of a weak acid titration, pH is approximately equal to:|pKa of the weak acid|pKw of water|7.00 always|14 minus pKa|0|Half-equivalence gives pH = pKa by the Henderson-Hasselbalch equation.",
        "What shape is a strong acid-strong base titration curve around the equivalence point?|A steep, nearly vertical rise in pH|A flat horizontal line at pH 7|A straight slow rise from pH 0 to 14|A curve that decreases from 14 to 0|0|A strong-strong titration has a sharp pH jump at equivalence.",
        "Which glassware delivers measured variable volumes of titrant during a titration?|A burette|A volumetric flask|A beaker|A pipette bulb|0|A burette has a scale for variable delivered volumes.",
        "Why is the equivalence point of a weak base-strong acid titration below pH 7?|The conjugate acid of the weak base makes the solution acidic|The strong acid is still in excess at equivalence|The base has no reaction with the acid|Water becomes neutral at every equivalence point|0|At equivalence the weak base has been converted to its acidic conjugate acid.",
        "A titration requires 25.0 mL of 0.100 M NaOH to neutralize 25.0 mL of HCl. What is the HCl concentration?|0.100 M|0.0500 M|0.200 M|1.00 M|0|Equal volumes and a 1:1 reaction give the same concentration."
      ])
    },
    equilibrium: {
      "solubility-equilibrium": decodeSet([
        "What does Ksp describe for a sparingly soluble salt?|The equilibrium constant for dissolving the solid in water|The rate of the reverse reaction only|The pH of the saturated solution|The temperature at which the salt melts|0|Ksp describes the dissolution equilibrium.",
        "For AgCl(s) <=> Ag+(aq) + Cl-(aq), which expression is Ksp?|[Ag+][Cl-]|[AgCl]/([Ag+][Cl-])|[Ag+]/[Cl-]|[AgCl][Ag+][Cl-]|0|Ksp is the product of dissolved ion concentrations for this 1:1 salt.",
        "If Ksp of AgCl is 1.8 x 10^-10, what is the molar solubility of AgCl in pure water?|About 1.3 x 10^-5 M|About 1.8 x 10^-10 M|About 3.6 x 10^-10 M|About 1.0 M|0|For a 1:1 salt, solubility is the square root of Ksp.",
        "What is the common-ion effect?|Adding an ion already present in the equilibrium shifts the equilibrium and often lowers solubility|Adding a common ion increases solubility without limit|Adding an ion always doubles Ksp|Removing water changes Ksp|0|A shared ion pushes the dissolution equilibrium toward the solid.",
        "For Mg(OH)2(s) <=> Mg2+(aq) + 2OH-(aq), Ksp equals:|[Mg2+][OH-]^2|[Mg2+][OH-]|[Mg2+]^2[OH-]|[Mg(OH)2]/([Mg2+][OH-]^2)|0|The coefficient 2 becomes the exponent on [OH-].",
        "If extra solid is added to a saturated solution at constant temperature, what happens?|The amount of dissolved ions stays the same in a dynamic equilibrium|Solubility increases without limit|Ksp increases|All ions precipitate completely|0|A saturated solution is already at equilibrium with solid.",
        "If Q is less than Ksp for a slightly soluble salt, the solution is:|Unsaturated and more solid can dissolve|Supersaturated and must precipitate|At equilibrium with excess solid|Always neutral|0|Q below Ksp means the solution can dissolve more solid.",
        "If Q is greater than Ksp, what tends to happen?|Precipitate forms until Q equals Ksp|More solid dissolves until Ksp increases|The salt becomes completely soluble|The equilibrium constant becomes zero|0|Q above Ksp means precipitation lowers ion concentrations.",
        "Why does adding HCl to saturated CaCO3 tend to increase its solubility?|H+ consumes CO3^2- and shifts the dissolution equilibrium forward|HCl increases Ksp to infinity|Cl- reacts with Ca2+ to form a gas|H+ adds carbonate ions to the solution|0|Removing carbonate ions pulls more solid into solution.",
        "Ksp values apply to a given salt at a stated temperature because:|The equilibrium constant depends on temperature|Ksp is the same at every temperature|Ksp depends only on container volume|Ksp changes when you add a catalyst|0|Equilibrium constants are temperature dependent."
      ])
    },
    kinetics: {
      "energy-profiles": decodeSet([
        "What does the peak of a reaction energy profile represent?|The transition state at the top of the activation barrier|The final product energy|The initial reactant energy|The equilibrium concentration|0|The peak is the highest-energy transition state.",
        "What is the activation energy, Ea, on an energy profile?|The energy difference from reactants to the transition state|The energy difference from products to reactants|The total energy released as heat|The difference in mass of reactants and products|0|Activation energy is measured from reactants up to the transition state.",
        "How does a catalyst change an energy profile?|It provides a lower-energy pathway, lowering the activation energy|It raises the product energy above the reactant energy|It removes the transition state|It changes the enthalpy change of the reaction|0|A catalyst lowers the barrier along a different pathway.",
        "In an energy profile, an exothermic reaction has:|Products lower in energy than reactants|Products higher in energy than reactants|The same energy for reactants and products|No activation barrier|0|Exothermic reactions release energy, so products lie lower.",
        "What is a reaction intermediate in a multistep mechanism?|A species formed in one step and consumed in a later step|The final product of the overall reaction|A catalyst that is never changed|A spectator ion that does not react|0|Intermediates appear and then disappear during the mechanism.",
        "How does increasing temperature affect the fraction of molecules with energy above Ea?|It increases because more molecules have high kinetic energy|It decreases because molecules slow down|It stays exactly the same|It becomes zero at high temperature|0|Higher temperature raises the fraction of energetic collisions.",
        "Which statement about a catalyst is correct?|It speeds the forward and reverse reactions and is regenerated overall|It is consumed completely in the reaction|It changes delta H for the overall reaction|It shifts the equilibrium constant toward products|0|A catalyst lowers the barrier for both directions and is regenerated.",
        "For a reaction with a large activation energy at a given temperature, the reaction is generally:|Slow because few collisions have enough energy to react|Fast because the barrier is easy to cross|At equilibrium immediately|Non-spontaneous under all conditions|0|A large barrier means few collisions can react.",
        "What is the effect of a catalyst on delta H for an overall reaction?|No change; it only lowers the activation energy of the pathway|It makes delta H more negative|It makes delta H more positive|It sets delta H to zero|0|A catalyst does not change the energy difference between reactants and products.",
        "In a potential energy diagram, the activated complex is located at:|The highest energy point along the reaction pathway|The lowest energy point among the products|The starting energy level of the reactants|The final energy level of the products|0|The activated complex sits at the energy maximum along the path."
      ])
    },
    thermochemistry: {
      "hess-law": decodeSet([
        "What does Hess's law state?|The overall enthalpy change equals the sum of enthalpy changes for any path between the same initial and final states|The overall enthalpy change depends only on the number of steps|Enthalpy change is always negative|Entropy change equals enthalpy change at constant pressure|0|Enthalpy is a state function, so the path does not matter.",
        "What is standard enthalpy of formation, delta H f?|The enthalpy change when one mole of a compound forms from elements in their standard states|The heat needed to dissolve one mole of a compound|The enthalpy change when a compound burns completely|The energy released when a bond forms|0|Formation enthalpy is defined from elements in standard states.",
        "What is the standard enthalpy of formation of O2(g) at standard conditions?|0 kJ/mol|-393.5 kJ/mol|+285.8 kJ/mol|Always positive|0|Elements in their standard states have zero formation enthalpy.",
        "How is reaction enthalpy calculated from formation enthalpies?|Sum of products minus sum of reactants, each multiplied by its stoichiometric coefficient|Sum of reactants minus sum of products|Product of all formation enthalpies|Average of reactant and product values|0|Products minus reactants gives the reaction enthalpy.",
        "For a reaction with delta H rxn = -120 kJ, the reverse reaction has delta H rxn equal to:|+120 kJ|-120 kJ|0 kJ|-240 kJ|0|Reversing a reaction flips the sign of enthalpy change.",
        "If a thermochemical equation is multiplied by 2, what happens to delta H?|It is multiplied by 2|It is divided by 2|It stays unchanged|It changes sign|0|Enthalpy scales with the amount of reaction.",
        "Which quantity is a state function?|Enthalpy (H)|Heat (q) transferred at a changing path|Work (w) done along a path|Reaction rate|0|Enthalpy depends only on the state of the system.",
        "What happens to delta H when a chemical equation is reversed?|The sign changes|The magnitude doubles|It becomes zero|It stays the same|0|Reversing reactants and products reverses heat flow.",
        "Use Hess's law: add delta H = +50 kJ and delta H = -120 kJ, then add the reverse of a step with delta H = +30 kJ. What is the overall delta H?|-100 kJ|+200 kJ|+140 kJ|-40 kJ|0|50 minus 120 minus 30 equals -100 kJ.",
        "Why can Hess's law use formation enthalpies when a reaction cannot be measured directly?|Enthalpy is a state function, so a pathway through elements gives the same overall change|Formation enthalpies are always zero|Every reaction occurs in one step|Energy is not conserved in chemical reactions|0|Any path between the same states gives the same enthalpy change."
      ])
    }
  }).forEach(([lessonId, sets]) => { Object.assign(authoredQuestionSets[lessonId], sets); });
  const content = {};
  Object.keys(lessonContent).forEach(lessonId => {
    const lesson = lessonContent[lessonId];
    const authored = authoredQuestionSets[lessonId];
    const existingQuestionSets = {};
    lesson.existing.forEach(([id]) => { existingQuestionSets[id] = authored[id]; });
    const newSublessons = lesson.modules.map(([id, title, intro, points, example, terms]) => ({
      id, title, intro, points: points.slice(), example,
      ...(Array.isArray(terms) && terms.length ? { terms: terms.map(term => term.slice()) } : {}),
      questions: authored[id]
    }));
    content[lessonId] = { existingQuestionSets, newSublessons };
  });
  window.chemicafeRandomMiniLessonContent = content;
  window.chemicafeStudyLessonEnrichment = {
    atoms: {
      terms: [
        ["Atomic number (Z)", "The number of protons in an atom's nucleus; it identifies the element."],
        ["Mass number (A)", "The total number of protons and neutrons in one atom."],
        ["Isotope", "An atom of the same element with the same proton count but a different neutron count."],
        ["Cation", "A positively charged ion formed when an atom loses one or more electrons."],
        ["Anion", "A negatively charged ion formed when an atom gains one or more electrons."],
        ["Average atomic mass", "The abundance-weighted average mass of an element's naturally occurring isotopes."]
      ],
      lesson: {
        title: "Count protons, neutrons, and electrons",
        explanation: "An atom is identified by its proton count. The mass number adds protons and neutrons. In a neutral atom, electrons equal protons. In an ion, the electron count changes, but the nucleus stays the same.",
        steps: ["Find the atomic number Z; it equals the proton count.", "Subtract Z from the mass number to get the neutron count.", "Subtract the signed charge from the proton count to get the electron count."],
        example: "For sodium-23 ion, ²³Na⁺: 11 protons, 23 − 11 = 12 neutrons, and 11 − 1 = 10 electrons.",
        mistake: "Do not change the proton count when forming an ordinary ion."
      }
    },
    ions: {
      terms: [
        ["Ionic bond", "The electrostatic attraction between oppositely charged ions in a compound."],
        ["Formula unit", "The smallest whole-number ratio of ions shown by an ionic formula."],
        ["Binary ionic compound", "An ionic compound made of two elements, usually a metal and a nonmetal."],
        ["Roman numeral", "A number such as (II) in a compound name that shows a metal ion's charge."],
        ["Transition metal", "An element in Groups 3–12 that often forms more than one ion charge."],
        ["Solubility", "The amount of a substance that dissolves in a given amount of solvent under stated conditions."]
      ],
      lesson: {
        title: "Write a neutral ionic formula",
        explanation: "An ionic formula shows the smallest whole-number ratio of ions that gives zero total charge. Write the cation first and the anion second. Use parentheses when more than one polyatomic ion is needed.",
        steps: ["Write the cation formula with its charge, then the anion formula with its charge.", "Find the smallest ion counts whose charges add to zero.", "Wrap a repeated polyatomic ion in parentheses and put its count outside."],
        example: "Al³⁺ and SO₄²⁻ need two Al³⁺ (+6) and three SO₄²⁻ (−6), giving Al₂(SO₄)₃.",
        mistake: "Never change a subscript inside a polyatomic ion to balance charge."
      }
    },
    "periodic-table": {
      terms: [
        ["Metalloid", "An element along the metal-nonmetal border with properties between both groups."],
        ["Alkali metal", "A Group 1 element, such as sodium or potassium, that commonly forms a +1 ion."],
        ["Alkaline earth metal", "A Group 2 element, such as magnesium or calcium, that commonly forms a +2 ion."],
        ["Halogen", "A Group 17 element, such as fluorine or chlorine, that commonly gains one electron."],
        ["Noble gas", "A Group 18 element with a filled outer valence shell and low reactivity."],
        ["Transition metal", "An element in Groups 3–12 that often has variable ion charges and forms colorful compounds."]
      ],
      lesson: {
        title: "Use groups and periods to predict behavior",
        explanation: "A period is a row and a group is a column. Across a period, protons increase and atoms usually get smaller. Down a group, new shells are added and atoms usually get larger. Elements in one group often have the same valence-electron count.",
        steps: ["Locate the element's period (row) and group (column).", "Use main-group patterns to estimate valence electrons.", "Check trends down and across rather than memorizing single facts."],
        example: "Sodium is Group 1, Period 3. It has one valence electron and forms Na⁺; chlorine is Group 17, Period 3, with seven valence electrons and forms Cl⁻.",
        mistake: "Do not use atomic mass to order elements; the modern table uses atomic number."
      }
    },
    "bohr-model": {
      terms: [
        ["Ground state", "The lowest-energy arrangement of electrons in an atom."],
        ["Excited state", "An arrangement in which an electron occupies a higher energy level than in the ground state."],
        ["Electron configuration", "A notation that lists the occupied orbitals and their electron counts."],
        ["Orbital", "A region of space where an electron is likely to be found; each holds at most two electrons."],
        ["Photon", "A packet of light energy emitted or absorbed when an electron changes energy level."],
        ["Emission spectrum", "The set of wavelengths of light emitted when excited atoms return to lower energy levels."]
      ],
      lesson: {
        title: "Move from shells to electron configurations",
        explanation: "Shell diagrams show how many electrons occupy each main energy level. Electron configurations give more detail by naming subshells such as 1s, 2s, and 2p. Electrons fill lower-energy orbitals first, and each orbital holds at most two electrons.",
        steps: ["Count the total electrons from the atomic number for a neutral atom.", "Fill orbitals in increasing energy order: 1s, 2s, 2p, 3s, 3p, 4s, 3d.", "Electrons absorb energy when moving up a level and emit a photon when falling down."],
        example: "Oxygen has eight electrons: 1s² 2s² 2p⁴. Its shell diagram is 2–6.",
        mistake: "The third shell can hold more than eight electrons once 3d orbitals fill."
      }
    },
    "lewis-diagrams": {
      terms: [
        ["Octet rule", "The tendency of many main-group atoms to reach eight valence electrons in bonds and lone pairs."],
        ["Duet rule", "The tendency of hydrogen to reach two valence electrons through one single bond."],
        ["Double bond", "Two shared electron pairs between two atoms, shown by two lines."],
        ["Triple bond", "Three shared electron pairs between two atoms, shown by three lines."],
        ["Formal charge", "A bookkeeping charge assigned to an atom in a Lewis structure."],
        ["Resonance structure", "One of several valid electron-dot structures that differ only in electron placement."]
      ],
      lesson: {
        title: "Build a Lewis structure step by step",
        explanation: "A Lewis structure accounts for every valence electron. Bonds use shared pairs, and lone pairs sit on individual atoms. After drawing a skeleton, place remaining electrons, form multiple bonds when an atom lacks an octet, and check formal charges.",
        steps: ["Count total valence electrons, adding one for each negative charge and subtracting one for each positive charge.", "Connect atoms with single bonds and place remaining electrons as lone pairs, starting with outer atoms.", "If a central atom lacks an octet, move lone pairs into double or triple bonds and check formal charges."],
        example: "CO₂ has 4 + 2(6) = 16 valence electrons. Two C=O double bonds use 8 electrons; two lone pairs on each oxygen use the other 8.",
        mistake: "Do not add or remove electrons without changing the overall charge."
      }
    },
    bonding: {
      terms: [
        ["Electronegativity", "A measure of how strongly an atom attracts shared electrons in a bond."],
        ["Polar covalent bond", "A covalent bond with unequal sharing of electrons because of different electronegativities."],
        ["Nonpolar covalent bond", "A covalent bond with equal or nearly equal sharing of bonding electrons."],
        ["Bond energy", "The energy needed to break one mole of a particular bond in a gaseous molecule."],
        ["Intermolecular force", "An attraction between separate particles, weaker than a typical covalent bond."],
        ["Hydrogen bond", "A strong intermolecular attraction between H bonded to N, O, or F and a lone pair on another N, O, or F."]
      ],
      lesson: {
        title: "Connect bonding to properties",
        explanation: "Bond type helps explain melting point, conductivity, and hardness. Ionic solids form lattices of ions and conduct only when ions can move. Metals have mobile delocalized electrons. Simple molecular substances have weak attractions between molecules, so they melt and boil at lower temperatures.",
        steps: ["Identify whether atoms transfer electrons, share them, or pool them in a metal.", "For covalent substances, compare electronegativities to judge bond polarity.", "Look at the forces between particles to predict melting and boiling points."],
        example: "NaCl has strong ionic attractions in a lattice, so it melts at a high temperature. CO₂ has covalent molecules held by weak dispersion forces, so it sublimes at a low temperature.",
        mistake: "Boiling a molecular substance breaks intermolecular attractions, not the covalent bonds inside each molecule."
      }
    },
    "molecular-shapes": {
      terms: [
        ["Electron geometry", "The arrangement of all electron domains around a central atom, including lone pairs."],
        ["Molecular geometry", "The shape described by the positions of atoms only around the central atom."],
        ["Bond angle", "The angle between two bonds that meet at the same atom."],
        ["Dipole moment", "A measure of the separation and size of opposite charges in a polar bond or molecule."],
        ["Polar molecule", "A molecule with a nonzero net dipole because of polar bonds and asymmetric shape."],
        ["Nonpolar molecule", "A molecule whose bond dipoles cancel or that has no polar bonds."]
      ],
      lesson: {
        title: "Go from electron domains to shape and polarity",
        explanation: "VSEPR counts every bond and lone pair around the central atom as one electron domain. Electron domains repel and spread out. The molecular shape uses only atom positions; lone pairs change the shape name and can compress bond angles.",
        steps: ["Count bonding domains and lone pairs on the central atom.", "Find the electron geometry, then remove lone pairs from the shape name to get the molecular geometry.", "Check whether bond dipoles cancel by symmetry to decide molecular polarity."],
        example: "H₂O has two bonding domains and two lone pairs: tetrahedral electron geometry, bent molecular shape, and a net dipole.",
        mistake: "Do not count a double or triple bond as multiple domains; each bond to an atom is one domain."
      }
    },
    properties: {
      terms: [
        ["Extensive property", "A property, such as mass or volume, that depends on the amount of sample."],
        ["Physical change", "A change in form, state, or mixture appearance without forming a new substance."],
        ["Chemical change", "A change that forms new substances with different chemical compositions."],
        ["Density", "Mass per unit volume of a substance, an intensive property."],
        ["Phase change", "A change of state such as melting, boiling, or sublimation."],
        ["Law of conservation of mass", "Mass is neither created nor destroyed in an ordinary chemical or physical change."]
      ],
      lesson: {
        title: "Use properties to classify matter and changes",
        explanation: "A physical change changes form, state, or mixture appearance without making a new substance. A chemical change forms new substances with different bonds and compositions. Intensive properties such as density do not depend on sample size; extensive properties such as mass do.",
        steps: ["Ask whether the change produces a new substance with a new chemical formula.", "Check signs such as gas formation, color change, or precipitate, but confirm with composition.", "Use density as a ratio of mass to volume when identifying a sample."],
        example: "Cutting aluminum foil is physical; burning magnesium ribbon in oxygen to form MgO is chemical.",
        mistake: "Dissolving salt in water is a physical change even though the salt separates into ions."
      }
    },
    "chemical-reactions": {
      terms: [
        ["Chemical equation", "A shorthand statement using formulas and an arrow to show reactants and products."],
        ["Coefficient", "A number in front of a formula that multiplies the atoms in that formula."],
        ["Subscript", "A small number inside a formula that shows the number of atoms of one element."],
        ["Aqueous (aq)", "A state label meaning a substance is dissolved in water."],
        ["Precipitate", "An insoluble solid that forms from ions in solution during a reaction."],
        ["Synthesis reaction", "A reaction in which two or more substances combine to form one product."]
      ],
      lesson: {
        title: "Balance equations without changing substances",
        explanation: "A balanced equation has the same number of each element's atoms on both sides. Coefficients multiply every atom in the formula that follows. Subscripts are part of the substance's identity, so changing them changes the chemical.",
        steps: ["List each element and count atoms on both sides.", "Adjust one coefficient at a time and recount, starting with elements that appear in only one reactant and one product.", "Check that total charge is balanced for ionic equations."],
        example: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O balances 3 C, 8 H, and 10 O on both sides.",
        mistake: "Never fix an imbalance by changing a subscript such as H₂O to H₂O₂."
      }
    },
    stoichiometry: {
      terms: [
        ["Avogadro's number", "The number 6.022 × 10²³, the number of particles in one mole."],
        ["Molar volume", "The volume occupied by one mole of a gas, about 22.4 L at STP for an ideal gas."],
        ["Limiting reactant", "The reactant that runs out first and limits the amount of product formed."],
        ["Excess reactant", "A reactant that remains after a reaction because another reactant runs out first."],
        ["Theoretical yield", "The maximum product mass predicted from the limiting reactant."],
        ["Percent yield", "Actual yield divided by theoretical yield, multiplied by 100%."]
      ],
      lesson: {
        title: "Solve a stoichiometry problem in order",
        explanation: "Stoichiometry problems use the balanced equation as a map between amounts. Convert the starting quantity to moles, use the mole ratio from coefficients, then convert to the requested unit. When two reactants are given, find the limiting reactant first.",
        steps: ["Balance the equation and convert the given quantity to moles.", "Multiply by the coefficient ratio to find moles of the target substance.", "Convert moles to grams, liters of gas, or particles, and check significant figures."],
        example: "For 2H₂ + O₂ → 2H₂O, 4.0 mol H₂ with excess O₂ forms 4.0 mol H₂O, which is 4.0 × 18.02 = 72.1 g.",
        mistake: "Use coefficients as mole ratios between substances; subscripts only describe atoms inside one formula."
      }
    },
    solutions: {
      terms: [
        ["Aqueous solution", "A solution in which water is the solvent."],
        ["Dilution", "Adding solvent to a solution to lower its concentration without changing solute moles."],
        ["Stock solution", "A concentrated solution used to prepare more dilute solutions."],
        ["Saturated solution", "A solution containing the maximum solute that can dissolve at a stated temperature."],
        ["Unsaturated solution", "A solution that can still dissolve more solute at a stated temperature."],
        ["Electrolyte", "A substance whose aqueous solution conducts electricity because it forms mobile ions."]
      ],
      lesson: {
        title: "Track moles through concentration and dilution",
        explanation: "Molarity is moles of solute per liter of solution. In a dilution, adding solvent changes volume and concentration but does not change the number of solute moles. Use M₁V₁ = M₂V₂ before and after dilution.",
        steps: ["Convert mass of solute to moles with n = m ÷ M when needed.", "Use M = n ÷ V with V in liters for molarity.", "For dilution, set M₁V₁ = M₂V₂ and solve for the unknown."],
        example: "50.0 mL of 2.00 M stock solution diluted to 200.0 mL gives M₂ = (2.00 × 50.0) ÷ 200.0 = 0.500 M.",
        mistake: "Use liters of solution, not liters of solvent, when calculating molarity."
      }
    },
    "acids-bases": {
      terms: [
        ["Conjugate acid-base pair", "Two species that differ by exactly one proton, such as NH₄⁺ and NH₃."],
        ["Strong acid", "An acid that ionizes almost completely in water."],
        ["Weak acid", "An acid that ionizes only partly in water and establishes an equilibrium."],
        ["Neutralization", "A reaction between an acid and a base that forms water and a salt."],
        ["pOH", "The negative base-10 logarithm of the hydroxide ion concentration."],
        ["Indicator", "A dye that changes color over a characteristic pH range."]
      ],
      lesson: {
        title: "Follow protons and pH calculations",
        explanation: "Brønsted–Lowry acids donate H⁺ and bases accept H⁺. Removing one proton from an acid gives its conjugate base. In dilute aqueous solution at 25 °C, pH + pOH = 14 and pH = −log[H₃O⁺].",
        steps: ["Identify which species loses or gains H⁺.", "For a strong acid or base, find [H₃O⁺] or [OH⁻] from concentration first.", "Convert between [H₃O⁺], pH, pOH, and [OH⁻] using pH + pOH = 14 at 25 °C."],
        example: "A 0.010 M HCl solution has [H₃O⁺] = 0.010 M, so pH = 2.00 and pOH = 12.00 at 25 °C.",
        mistake: "A weak acid is not necessarily dilute; strength describes how fully it ionizes, not how much is dissolved."
      }
    },
    equilibrium: {
      terms: [
        ["Reversible reaction", "A reaction that can proceed in both forward and reverse directions."],
        ["Equilibrium expression", "A ratio of product concentrations or pressures over reactant values, each raised to its coefficient."],
        ["Le Châtelier's principle", "A system at equilibrium shifts to partly oppose a change in concentration, pressure, or temperature."],
        ["Equilibrium position", "The relative amounts of reactants and products present at equilibrium."],
        ["Solubility product (Ksp)", "The equilibrium constant for dissolving a sparingly soluble ionic solid."],
        ["Catalyst", "A substance that speeds a reaction by lowering activation energy without being consumed overall."]
      ],
      lesson: {
        title: "Use Q and K to predict change",
        explanation: "At equilibrium, forward and reverse rates are equal and concentrations stay constant. The equilibrium constant K comes from the balanced equation with products over reactants, each raised to its coefficient. Q has the same form but uses current concentrations; comparing Q with K predicts the net direction.",
        steps: ["Write the equilibrium expression, omitting pure solids and pure liquids.", "Calculate Q from current concentrations and compare it with K at the same temperature.", "If Q < K, net reaction moves forward; if Q > K, it moves backward; if Q = K, the system is at equilibrium."],
        example: "For N₂O₄ ⇌ 2NO₂, K = [NO₂]² ÷ [N₂O₄]. If Q is smaller than K, more NO₂ forms until Q reaches K.",
        mistake: "A catalyst speeds both directions equally and does not change K or the equilibrium position."
      }
    },
    kinetics: {
      terms: [
        ["Collision theory", "The model that reactions occur when particles collide with enough energy and the right orientation."],
        ["Effective collision", "A collision that has enough energy and proper orientation to form products."],
        ["Reaction mechanism", "The step-by-step sequence of elementary reactions by which a reaction occurs."],
        ["Rate law", "An equation that relates reaction rate to reactant concentrations and a rate constant."],
        ["Reaction order", "The exponent of a reactant's concentration in an experimentally determined rate law."],
        ["Half-life", "The time needed for half of a reactant to be consumed in a reaction."]
      ],
      lesson: {
        title: "Connect collisions, rates, and energy barriers",
        explanation: "Reaction rate measures how quickly reactant or product concentration changes. Only collisions with enough energy and the right orientation are effective. Temperature, concentration, surface area, and catalysts change rate by changing collision frequency or the fraction of successful collisions.",
        steps: ["Write the rate law from experimental data; reaction orders are not simply the balanced equation coefficients.", "Use the slow step of a mechanism to reason about the rate-determining step.", "Use an energy profile to compare activation energy and the effect of a catalyst."],
        example: "Doubling [A] doubles the rate when the rate law is rate = k[A], so the reaction is first order in A.",
        mistake: "A catalyst lowers activation energy and speeds reaction but does not change ΔH or K."
      }
    },
    thermochemistry: {
      terms: [
        ["Surroundings", "Everything outside the chosen system that can exchange energy with it."],
        ["Exothermic process", "A process that releases heat to its surroundings and has negative ΔH."],
        ["Endothermic process", "A process that absorbs heat from its surroundings and has positive ΔH."],
        ["Calorimetry", "The experimental measurement of heat exchanged during a process."],
        ["Standard enthalpy of formation", "The enthalpy change when one mole of a compound forms from elements in their standard states."],
        ["Gibbs free energy (ΔG)", "A thermodynamic quantity that indicates whether a process is favored at stated conditions."]
      ],
      lesson: {
        title: "Separate heat, enthalpy, and spontaneity",
        explanation: "Calorimetry measures heat transfer using q = mcΔT. At constant pressure, enthalpy change equals heat transferred, so exothermic reactions have negative ΔH. Gibbs free energy combines enthalpy and entropy: ΔG = ΔH − TΔS, with T in kelvin.",
        steps: ["Assign signs carefully: q positive means the chosen system absorbs heat.", "Convert ΔS to kJ/(mol·K) when ΔH is in kJ/mol before using ΔG.", "Use the sign of ΔG to judge thermodynamic favorability, not reaction speed."],
        example: "If ΔH = −50 kJ/mol and TΔS = +20 kJ/mol at the stated temperature, ΔG = −50 − 20 = −70 kJ/mol, so the forward process is favored.",
        mistake: "A negative ΔG does not mean the reaction will happen quickly; kinetics controls rate."
      }
    },
    "lab-safety": {
      terms: [
        ["Hazard pictogram", "A symbol on a chemical label that shows a specific type of danger."],
        ["Safety Data Sheet (SDS)", "A document that lists a chemical's hazards, handling, and emergency steps."],
        ["Fume hood", "A ventilated enclosure used to limit exposure to vapors when instructed."],
        ["Corrosive", "A substance that can damage skin, eyes, or metal on contact."],
        ["Flammable", "A substance that catches fire easily near a heat or spark source."],
        ["Wafting", "Gently moving vapors toward your nose to detect an odor safely when instructed."]
      ],
      lesson: {
        title: "Read hazards before you begin",
        explanation: "Chemical labels and Safety Data Sheets list hazards, handling, and emergency steps. A fume hood protects you from vapors when instructed. Good lab habits include reading the procedure first, using required PPE, and asking when a step is unclear.",
        steps: ["Read the full procedure and identify hazardous steps before starting.", "Check labels and hazard pictograms; use a fume hood for volatile or toxic materials when directed.", "Know the locations of the eyewash, safety shower, fire extinguisher, and exits."],
        example: "Before heating a flammable liquid, check the procedure and use a water bath or fume hood only as instructed; never use an open flame near flammable vapors.",
        mistake: "Never smell a chemical directly; waft vapors toward your nose only when the procedure allows it."
      }
    }
  };
})();
