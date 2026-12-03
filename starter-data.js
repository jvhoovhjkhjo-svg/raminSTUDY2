/* Starter content. Import these materials from the admin dashboard after connecting Supabase. */
window.STARTER_RESOURCES = [
      {
        id: "fractions-6", title: "Fractions Made Simple", subject: "Mathematics", classLevel: 6, type: "Notes", time: "8 min read",
        description: "Understand numerators, denominators, equivalent fractions and simplification with easy examples.",
        intro: "A fraction shows a part of a whole. Once you understand what the top and bottom numbers mean, comparing and simplifying fractions becomes much easier.",
        points: [
          ["Numerator and denominator", "The numerator is the top number and counts the selected parts. The denominator is the bottom number and shows the total equal parts."],
          ["Equivalent fractions", "Multiply or divide the numerator and denominator by the same non-zero number to get an equivalent fraction."],
          ["Simplest form", "Divide both numbers by their highest common factor (HCF). A fraction is in simplest form when the only common factor is 1."],
          ["Comparing fractions", "For the same denominator, compare numerators. For different denominators, first rewrite them with a common denominator."]
        ],
        example: "To simplify 12/18, find the HCF of 12 and 18, which is 6. Divide both by 6: 12 ÷ 6 = 2 and 18 ÷ 6 = 3. So, 12/18 = 2/3.",
        tip: "Draw a pizza or chocolate bar and shade the fraction. A quick picture can reveal whether two fractions are equivalent."
      },
      {
        id: "algebra-8", title: "Algebra: Linear Equations in One Variable", subject: "Mathematics", classLevel: 8, type: "Notes", time: "10 min read",
        description: "Learn to isolate a variable, balance both sides and check your answer step by step.",
        intro: "A linear equation in one variable contains a single variable with power 1. Solving it means finding the value that makes both sides equal.",
        points: [
          ["Keep the balance", "Whatever operation you perform on one side—addition, subtraction, multiplication or division—perform on the other side too."],
          ["Collect like terms", "Move variable terms to one side and constants to the other. Change the sign when a term crosses the equals sign."],
          ["Isolate the variable", "Use inverse operations: addition undoes subtraction, and multiplication undoes division."],
          ["Verify the solution", "Substitute your answer into the original equation. The left-hand side and right-hand side must be equal."]
        ],
        example: "Solve 3x + 5 = 20. Subtract 5 from both sides: 3x = 15. Divide both sides by 3: x = 5. Check: 3(5) + 5 = 20, so the answer is correct.",
        tip: "Write one operation per line and align the equals signs. Neat working makes mistakes much easier to spot."
      },
      {
        id: "quadratic-10", title: "Quadratic Equations: Revision Sheet", subject: "Mathematics", classLevel: 10, type: "Revision", time: "12 min read",
        description: "Revise factorisation, the quadratic formula, discriminants and the nature of roots.",
        intro: "A quadratic equation has the standard form ax² + bx + c = 0, where a ≠ 0. It can have two, one or no real roots.",
        points: [
          ["Factorisation", "Split the middle term into two numbers whose product is ac and whose sum is b, then factor by grouping."],
          ["Quadratic formula", "When factorisation is difficult, use x = (−b ± √(b² − 4ac)) / 2a."],
          ["The discriminant", "D = b² − 4ac. If D > 0 there are two distinct real roots; if D = 0 there are two equal real roots; if D < 0 there are no real roots."],
          ["Roots and coefficients", "For ax² + bx + c = 0, the sum of roots is −b/a and the product of roots is c/a."]
        ],
        example: "For x² − 5x + 6 = 0, find two numbers with product 6 and sum −5: −2 and −3. Factor as (x − 2)(x − 3) = 0, giving x = 2 or x = 3.",
        tip: "Before using the formula, check whether the expression factorises easily. It is often faster and gives useful practice."
      },
      {
        id: "trigonometry-10", title: "Trigonometry Practice Set", subject: "Mathematics", classLevel: 10, type: "Practice", time: "15 min practice",
        description: "Practise trigonometric ratios, standard angles and simple right-triangle problems.",
        intro: "Use this guided practice sheet to strengthen your understanding of sine, cosine and tangent in right-angled triangles.",
        points: [
          ["Question 1", "In a right triangle, the side opposite angle A is 6 cm and the hypotenuse is 10 cm. Find sin A and cos A."],
          ["Question 2", "Evaluate sin² 30° + cos² 30°. Explain which identity your answer demonstrates."],
          ["Question 3", "If tan A = 3/4, construct the ratio of the three sides and find sin A and cos A."],
          ["Question 4", "A ladder reaches 6 m up a vertical wall and makes a 30° angle with the ground. Find the ladder's length."]
        ],
        example: "For Question 1, sin A = opposite/hypotenuse = 6/10 = 3/5. Use Pythagoras to find the adjacent side: √(10² − 6²) = 8. Then cos A = 8/10 = 4/5.",
        tip: "Always label the hypotenuse first, then mark the opposite and adjacent sides relative to the angle in the question."
      },
      {
        id: "photosynthesis-7", title: "Photosynthesis: Clear & Complete Notes", subject: "Science", classLevel: 7, type: "Notes", time: "9 min read",
        description: "Learn how green plants make food, what they need and why the process matters.",
        intro: "Photosynthesis is the process by which green plants use light energy to make glucose from carbon dioxide and water. Oxygen is released as a by-product.",
        points: [
          ["The word equation", "Carbon dioxide + water → glucose + oxygen. Light energy and chlorophyll are needed for the reaction."],
          ["Where it happens", "Most photosynthesis occurs in the leaves, inside chloroplasts. The green pigment chlorophyll absorbs light energy."],
          ["Raw materials", "Roots absorb water, while carbon dioxide enters leaves through tiny pores called stomata."],
          ["Why it matters", "Photosynthesis forms the base of most food chains and releases oxygen needed by many living organisms."]
        ],
        example: "A variegated leaf has green and non-green patches. After iodine testing, the green patches turn blue-black, showing starch formation. Non-green patches do not, showing chlorophyll is necessary.",
        tip: "Explain the word equation aloud without looking, then list where each raw material comes from."
      },
      {
        id: "matter-9", title: "Matter Around Us: Key Concepts", subject: "Science", classLevel: 9, type: "Notes", time: "11 min read",
        description: "Revise states of matter, particle behaviour, mixtures and changes of state.",
        intro: "Matter is anything that has mass and occupies space. Its properties can be explained by the arrangement, movement and attraction of its particles.",
        points: [
          ["Solids", "Particles are tightly packed and vibrate about fixed positions. Solids have definite shape and volume."],
          ["Liquids", "Particles are close but can move around one another. Liquids have definite volume but take the shape of their container."],
          ["Gases", "Particles are far apart and move freely. Gases have neither definite shape nor definite volume and are highly compressible."],
          ["Changes of state", "Melting, evaporation, condensation, freezing and sublimation occur due to changes in temperature or pressure."]
        ],
        example: "When ice absorbs heat, its particles gain energy and vibrate faster. At the melting point, the rigid arrangement breaks down and solid ice becomes liquid water.",
        tip: "Draw three particle diagrams for solid, liquid and gas. Use them to explain shape, volume and compressibility."
      },
      {
        id: "light-10", title: "Light: Reflection & Refraction", subject: "Science", classLevel: 10, type: "Revision", time: "13 min read",
        description: "A focused review of mirror and lens rules, ray diagrams and sign conventions.",
        intro: "Reflection is the bouncing back of light from a surface. Refraction is the change in direction of light when it passes from one transparent medium to another.",
        points: [
          ["Laws of reflection", "The angle of incidence equals the angle of reflection. The incident ray, reflected ray and normal lie in the same plane."],
          ["Mirror formula", "For spherical mirrors, 1/f = 1/v + 1/u and magnification m = −v/u = h′/h."],
          ["Lens formula", "For thin lenses, 1/f = 1/v − 1/u and magnification m = v/u = h′/h."],
          ["Refractive index", "The refractive index of a medium is the speed of light in vacuum divided by the speed of light in that medium."]
        ],
        example: "An object is placed 30 cm from a concave mirror of focal length 15 cm. Using 1/f = 1/v + 1/u with the standard sign convention gives v = −30 cm: a real image forms 30 cm in front of the mirror.",
        tip: "Write the sign convention beside every numerical. Most errors come from using the correct formula with an incorrect sign."
      },
      {
        id: "motion-9", title: "Motion Numericals: Guided Practice", subject: "Science", classLevel: 9, type: "Practice", time: "18 min practice",
        description: "Work through speed, velocity, acceleration and distance–time graph questions.",
        intro: "Motion describes a change in position with time. These questions use the core relationships between distance, displacement, speed, velocity and acceleration.",
        points: [
          ["Question 1", "A cyclist covers 240 m in 30 s at constant speed. Calculate the speed in m/s and convert it to km/h."],
          ["Question 2", "A bus increases its velocity from 10 m/s to 25 m/s in 5 s. Find its acceleration."],
          ["Question 3", "An object starts from rest and accelerates at 2 m/s² for 6 s. Find its final velocity and distance travelled."],
          ["Question 4", "Sketch a distance–time graph for an object at rest, then for an object moving with uniform speed."]
        ],
        example: "For Question 2, acceleration = (final velocity − initial velocity)/time = (25 − 10)/5 = 3 m/s². The positive sign shows velocity is increasing.",
        tip: "Before calculating, write the known values with units and the equation you plan to use. Convert all units first."
      },
      {
        id: "grammar-6", title: "Parts of Speech: Quick Grammar Guide", subject: "English", classLevel: 6, type: "Notes", time: "7 min read",
        description: "Identify nouns, pronouns, verbs, adjectives, adverbs, prepositions and more.",
        intro: "Parts of speech describe the job a word does in a sentence. Knowing these jobs helps you build clearer sentences and understand grammar rules.",
        points: [
          ["Naming words", "A noun names a person, place, animal, thing or idea. A pronoun replaces a noun, such as he, she, it or they."],
          ["Action and being", "A verb shows an action or state: run, think, is and seem are verbs."],
          ["Describing words", "An adjective describes a noun or pronoun. An adverb often describes a verb, adjective or another adverb."],
          ["Connecting words", "A preposition shows a relationship, a conjunction joins words or clauses, and an interjection expresses a sudden feeling."]
        ],
        example: "In ‘The curious cat quietly opened the old door’, cat and door are nouns, curious and old are adjectives, opened is a verb, and quietly is an adverb.",
        tip: "Do not memorise a word's category in isolation. Some words change their part of speech depending on how they are used."
      },
      {
        id: "comprehension-8", title: "Reading Comprehension Practice", subject: "English", classLevel: 8, type: "Practice", time: "14 min practice",
        description: "Build confidence with main ideas, inference, vocabulary and evidence-based answers.",
        intro: "Strong comprehension is more than reading every word. It means identifying the central message, noticing evidence and making sensible inferences.",
        points: [
          ["Before reading", "Preview the title and headings. Ask yourself what you already know and what you expect the passage to discuss."],
          ["First read", "Read without stopping for every unknown word. Underline the main idea and note the purpose of each paragraph."],
          ["Answering questions", "For factual questions, point to evidence in the text. For inference questions, combine textual clues with logical reasoning."],
          ["Vocabulary in context", "Use nearby words, contrasts and examples to work out a likely meaning before checking a dictionary."]
        ],
        example: "If a passage says, ‘Maya refreshed the page every few seconds and jumped when the phone finally rang,’ you can infer that she was anxiously waiting for news, even though the word ‘anxious’ is not used.",
        tip: "Answer in your own words unless the question asks for a quotation. This shows that you understand rather than simply copy."
      },
      {
        id: "letter-10", title: "Formal Letter Writing: Format & Phrases", subject: "English", classLevel: 10, type: "Revision", time: "8 min read",
        description: "Review formal letter structure, polite language, common openings and closings.",
        intro: "A formal letter communicates a clear purpose in a polite, organised way. It is commonly used for applications, complaints, enquiries and requests.",
        points: [
          ["Set out the details", "Include the sender's address, date, receiver's designation and address, subject, salutation, body and complimentary close."],
          ["Write a precise subject", "The subject should summarise the purpose in one short line, not tell the whole story."],
          ["Organise the body", "Introduce the purpose, give relevant details in the middle, and end with the action or response you expect."],
          ["Keep the tone formal", "Use complete sentences and polite wording. Avoid slang, contractions and emotional or accusatory language."]
        ],
        example: "Opening: ‘I am writing to request…’ Closing: ‘I would be grateful if you could look into this matter at the earliest.’ Use ‘Yours faithfully’ with ‘Dear Sir/Madam’.",
        tip: "After writing, check four things: clear purpose, logical paragraphs, correct format and a polite request for action."
      },
      {
        id: "latitude-6", title: "Latitude & Longitude Made Easy", subject: "Social Science", classLevel: 6, type: "Notes", time: "8 min read",
        description: "Understand the globe's grid, important parallels, meridians and locating places.",
        intro: "Latitude and longitude form an imaginary grid on Earth. Together, they help us describe the exact location of a place.",
        points: [
          ["Latitude", "Latitudes are horizontal parallels measured north or south of the Equator, from 0° to 90°."],
          ["Important parallels", "The Equator is 0°. The Tropic of Cancer is 23½°N, the Tropic of Capricorn is 23½°S, and the polar circles lie near 66½°."],
          ["Longitude", "Longitudes are vertical meridians measured east or west of the Prime Meridian, which is 0° and passes through Greenwich."],
          ["Using coordinates", "Latitude and longitude intersect at one point. State latitude first, followed by longitude."]
        ],
        example: "A location at 28°N, 77°E lies about 28 degrees north of the Equator and 77 degrees east of the Prime Meridian—approximately Delhi, India.",
        tip: "Remember: ‘lat’ lines are like the rungs of a ladder. Longitude lines run from pole to pole and are widest apart at the Equator."
      },
      {
        id: "constitution-8", title: "The Indian Constitution: Key Features", subject: "Social Science", classLevel: 8, type: "Notes", time: "10 min read",
        description: "An accessible introduction to constitutional values, rights and the structure of government.",
        intro: "The Constitution is the supreme set of rules and principles by which a country is governed. It defines institutions, powers and the rights and duties of people.",
        points: [
          ["Why a constitution matters", "It establishes the rules of government, limits misuse of power and protects people from arbitrary decisions."],
          ["The Preamble", "The opening statement presents core ideals: justice, liberty, equality and fraternity, and describes India as sovereign, socialist, secular and democratic."],
          ["Fundamental Rights", "These protect essential freedoms and equality, including equality before law, freedom of expression and protection against discrimination."],
          ["Separation of powers", "The legislature makes laws, the executive implements them and the judiciary interprets them and settles disputes."]
        ],
        example: "If a rule treats people unfairly because of their religion, the principle of equality and the Fundamental Rights can be used to challenge that rule.",
        tip: "Connect each key feature to a real-life example. Civics becomes easier when you see how ideas affect everyday life."
      },
      {
        id: "revolution-9", title: "The French Revolution: Timeline", subject: "Social Science", classLevel: 9, type: "Revision", time: "10 min read",
        description: "Follow the major events of 1789–1799 and connect causes with consequences.",
        intro: "The French Revolution transformed France's political and social order. A timeline helps connect financial crisis, inequality, new ideas and political action.",
        points: [
          ["5 May 1789", "The Estates-General meets at Versailles after a severe financial crisis and widespread social discontent."],
          ["14 July 1789", "The Bastille is stormed. The event becomes a powerful symbol of resistance to royal authority."],
          ["August 1789", "Feudal privileges are abolished and the Declaration of the Rights of Man and of the Citizen is adopted."],
          ["1792–1799", "France becomes a republic in 1792, passes through war and the Reign of Terror, and Napoleon rises to power in 1799."]
        ],
        example: "Cause-and-effect chain: rising debt + unfair taxation + food shortages → public anger → demand for representation → challenge to absolute monarchy.",
        tip: "Do not memorise dates as isolated facts. For each event, say what caused it and what changed because of it."
      },
      {
        id: "algorithms-8", title: "Introduction to Algorithms", subject: "Computer Science", classLevel: 8, type: "Notes", time: "8 min read",
        description: "Learn what algorithms are and how to express clear steps with flowcharts and pseudocode.",
        intro: "An algorithm is a finite, ordered set of clear instructions for completing a task or solving a problem. Computers follow algorithms exactly.",
        points: [
          ["Clear and finite", "Each step must be unambiguous, and the instructions must eventually finish rather than continue forever."],
          ["Input and output", "Many algorithms receive input, process it and produce an output, though not every algorithm needs external input."],
          ["Sequence and decisions", "Steps may run in order, branch according to conditions, or repeat through loops."],
          ["Testing", "Try normal cases, boundary cases and unusual input. Tracing the steps by hand can reveal missing instructions."]
        ],
        example: "To find the larger of two numbers A and B: read A and B; if A > B, display A; otherwise display B; stop. Every possible pair follows a defined path.",
        tip: "Before writing code, explain the solution in everyday language. If a friend cannot follow it, a computer will not be able to either."
      },
      {
        id: "python-9", title: "Python Basics: Variables & Data Types", subject: "Computer Science", classLevel: 9, type: "Notes", time: "11 min read",
        description: "Start coding with variables, strings, integers, floats, booleans and simple input.",
        intro: "Python is a readable programming language. Variables let a program store values, while data types describe what kind of value is stored.",
        points: [
          ["Variables", "A variable is a name associated with a value. Example: age = 14. Use descriptive names such as total_marks instead of x."],
          ["Numbers", "Integers are whole numbers, while floats contain decimal points. Operators include +, −, *, / and ** for powers."],
          ["Strings", "Strings store text inside quotes, such as name = ‘Asha’. Use input() to read text from the user."],
          ["Booleans and conversion", "A Boolean is True or False. Convert input to a number with int() or float() before arithmetic."]
        ],
        example: "name = input('Your name: ')\nage = int(input('Your age: '))\nprint('Hello', name)\nprint('Next year you will be', age + 1)",
        tip: "Type the examples yourself instead of copying them. Change one thing at a time and predict the output before running the code."
      },
      {
        id: "html-10", title: "HTML Tags Practice Worksheet", subject: "Computer Science", classLevel: 10, type: "Practice", time: "16 min practice",
        description: "Practise headings, paragraphs, links, lists, images and page structure in HTML.",
        intro: "HTML describes the structure and meaning of a web page. Tags usually come in pairs, with opening and closing tags around content.",
        points: [
          ["Task 1: Structure", "Create an HTML document with a head containing a title and a body containing one h1 heading and one paragraph."],
          ["Task 2: Lists", "Make an unordered list of three favourite subjects, then an ordered list of three steps in your morning routine."],
          ["Task 3: Links and images", "Add a link to an educational website and an image with a useful alt attribute."],
          ["Task 4: Semantic layout", "Use header, main, section and footer elements to organise a simple page about your school."]
        ],
        example: "<h1>My Study Page</h1>\n<p>Today I am learning HTML.</p>\n<ul><li>Structure</li><li>Links</li><li>Lists</li></ul>",
        tip: "Indent nested elements and close each tag as you write it. Use meaningful alt text that explains an image's purpose."
      },
      {
        id: "sets-11", title: "Sets & Venn Diagrams", subject: "Mathematics", classLevel: 11, type: "Notes", time: "12 min read",
        description: "Understand set notation, subsets, union, intersection, complement and Venn diagrams.",
        intro: "A set is a well-defined collection of distinct objects. Set language provides a foundation for functions, probability and many other topics.",
        points: [
          ["Notation", "x ∈ A means x belongs to set A. The empty set is ∅. Roster form lists members; set-builder form states a rule."],
          ["Subsets", "A ⊆ B means every member of A is also in B. If A ⊆ B and A ≠ B, then A is a proper subset of B."],
          ["Union and intersection", "A ∪ B contains members in A or B or both. A ∩ B contains only members common to both sets."],
          ["Complement", "A′ contains elements of the universal set U that are not in A. A Venn diagram helps visualise these relationships."]
        ],
        example: "If A = {1, 2, 3} and B = {3, 4}, then A ∪ B = {1, 2, 3, 4}, A ∩ B = {3}, and the repeated 3 is listed only once.",
        tip: "Shade a Venn diagram for every operation before calculating. It prevents confusion between ‘or’ (union) and ‘and’ (intersection)."
      },
      {
        id: "chemistry-12", title: "Chemical Kinetics: Revision Notes", subject: "Science", classLevel: 12, type: "Revision", time: "14 min read",
        description: "Review reaction rates, rate laws, order, half-life and the Arrhenius equation.",
        intro: "Chemical kinetics studies how fast reactions occur and the factors that control their rates. It connects concentration, temperature and reaction mechanisms.",
        points: [
          ["Reaction rate", "Rate is the change in concentration of a reactant or product per unit time, with signs chosen so the rate is positive."],
          ["Rate law and order", "For rate = k[A]^m[B]^n, the overall order is m + n. Orders are determined experimentally, not simply from balanced-equation coefficients."],
          ["First-order reactions", "The integrated law is ln[A] = ln[A]₀ − kt. Half-life is t½ = 0.693/k and is independent of initial concentration."],
          ["Temperature", "The Arrhenius equation k = Ae^(−Ea/RT) links rate constant, activation energy and temperature."]
        ],
        example: "If a first-order reaction has k = 0.0231 s⁻¹, its half-life is 0.693/0.0231 = 30 s. After 60 s, one quarter of the original reactant remains.",
        tip: "Check the units of k to identify the order quickly: s⁻¹ for first order and L mol⁻¹ s⁻¹ for second order."
      }
    ];
