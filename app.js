const recipes = [
  {
    id: "chicken-fajita-bowls",
    name: "Chicken Fajita Bowls",
    tags: ["Mexican", "Meal prep", "No fish"],
    time: "25 min",
    servings: 4,
    ingredients: [
      { name: "Chicken breast", amount: "1.5 lb", category: "Protein" },
      { name: "White rice", amount: "2 cups", category: "Pantry" },
      { name: "Bell peppers", amount: "3", category: "Produce" },
      { name: "Yellow onion", amount: "1", category: "Produce" },
      { name: "Corn", amount: "1 cup", category: "Pantry" },
      { name: "Cheddar cheese", amount: "1 cup", category: "Dairy" },
      { name: "Taco seasoning", amount: "1 packet", category: "Pantry" },
      { name: "Salsa", amount: "1 jar", category: "Pantry" },
    ],
    instructions: [
      "Cook the rice according to the package directions and set it aside for bowls.",
      "Slice the bell peppers and onion, then saute them until softened and lightly browned.",
      "Season the chicken with taco seasoning and cook it in the same pan until done.",
      "Portion rice, chicken, peppers, onion, corn, cheese, and salsa into meal prep containers.",
    ],
  },
  {
    id: "turkey-taco-rice",
    name: "Turkey Taco Rice",
    tags: ["Mexican", "Meal prep", "No fish"],
    time: "28 min",
    servings: 4,
    ingredients: [
      { name: "Ground turkey", amount: "1 lb", category: "Protein" },
      { name: "White rice", amount: "2 cups", category: "Pantry" },
      { name: "Bell peppers", amount: "2", category: "Produce" },
      { name: "Yellow onion", amount: "1", category: "Produce" },
      { name: "Corn", amount: "1 cup", category: "Pantry" },
      { name: "Cheddar cheese", amount: "1 cup", category: "Dairy" },
      { name: "Taco seasoning", amount: "1 packet", category: "Pantry" },
    ],
    instructions: [
      "Cook the rice and keep it warm while the turkey mixture comes together.",
      "Brown the ground turkey in a skillet, then add taco seasoning with a splash of water.",
      "Stir in peppers, onion, and corn, cooking until the vegetables are tender.",
      "Divide rice and turkey mixture into containers and top with cheddar cheese.",
    ],
  },
  {
    id: "sausage-pepper-pasta",
    name: "Sausage Pepper Pasta",
    tags: ["Italian", "Meal prep", "No fish"],
    time: "30 min",
    servings: 4,
    ingredients: [
      { name: "Italian sausage", amount: "1 lb", category: "Protein" },
      { name: "Penne pasta", amount: "12 oz", category: "Pantry" },
      { name: "Bell peppers", amount: "3", category: "Produce" },
      { name: "Yellow onion", amount: "1", category: "Produce" },
      { name: "Marinara sauce", amount: "1 jar", category: "Pantry" },
      { name: "Mozzarella", amount: "1 cup", category: "Dairy" },
      { name: "Italian seasoning", amount: "1 tbsp", category: "Pantry" },
    ],
    instructions: [
      "Boil the pasta until just al dente, then drain it and reserve a little pasta water.",
      "Brown the Italian sausage in a large skillet, breaking it into bite-size pieces.",
      "Add sliced peppers and onion, cooking until soft, then stir in marinara and Italian seasoning.",
      "Toss with pasta, add mozzarella, and portion into containers.",
    ],
  },
  {
    id: "chicken-parmesan-pasta",
    name: "Chicken Parmesan Pasta",
    tags: ["Italian", "Meal prep", "No fish"],
    time: "35 min",
    servings: 4,
    ingredients: [
      { name: "Chicken breast", amount: "1.5 lb", category: "Protein" },
      { name: "Penne pasta", amount: "12 oz", category: "Pantry" },
      { name: "Marinara sauce", amount: "1 jar", category: "Pantry" },
      { name: "Mozzarella", amount: "1 cup", category: "Dairy" },
      { name: "Parmesan", amount: "1/2 cup", category: "Dairy" },
      { name: "Italian seasoning", amount: "1 tbsp", category: "Pantry" },
      { name: "Bread crumbs", amount: "1 cup", category: "Pantry" },
    ],
    instructions: [
      "Cook the pasta until al dente and drain it.",
      "Season chicken with Italian seasoning, coat lightly with bread crumbs, and cook until golden and done.",
      "Warm marinara in a skillet, then combine it with the pasta.",
      "Slice chicken over the pasta and top each portion with mozzarella and parmesan.",
    ],
  },
  {
    id: "turkey-meatball-marinara-bowls",
    name: "Turkey Meatball Marinara Bowls",
    tags: ["Italian", "Meal prep", "No fish"],
    time: "40 min",
    servings: 4,
    ingredients: [
      { name: "Ground turkey", amount: "1 lb", category: "Protein" },
      { name: "White rice", amount: "2 cups", category: "Pantry" },
      { name: "Marinara sauce", amount: "1 jar", category: "Pantry" },
      { name: "Mozzarella", amount: "1 cup", category: "Dairy" },
      { name: "Parmesan", amount: "1/2 cup", category: "Dairy" },
      { name: "Italian seasoning", amount: "1 tbsp", category: "Pantry" },
      { name: "Bread crumbs", amount: "1/2 cup", category: "Pantry" },
    ],
    instructions: [
      "Mix ground turkey, bread crumbs, parmesan, and Italian seasoning, then roll into meatballs.",
      "Bake or pan-sear the meatballs until cooked through.",
      "Warm marinara sauce and simmer the meatballs in it for a few minutes.",
      "Serve over rice with mozzarella, then portion into containers.",
    ],
  },
  {
    id: "creamy-chicken-pepper-pasta",
    name: "Creamy Chicken Pepper Pasta",
    tags: ["Italian", "Meal prep", "No fish"],
    time: "35 min",
    servings: 4,
    ingredients: [
      { name: "Chicken breast", amount: "1.5 lb", category: "Protein" },
      { name: "Penne pasta", amount: "12 oz", category: "Pantry" },
      { name: "Bell peppers", amount: "3", category: "Produce" },
      { name: "Yellow onion", amount: "1", category: "Produce" },
      { name: "Heavy cream", amount: "1 cup", category: "Dairy" },
      { name: "Parmesan", amount: "3/4 cup", category: "Dairy" },
      { name: "Italian seasoning", amount: "1 tbsp", category: "Pantry" },
    ],
    instructions: [
      "Cook the pasta until al dente, then drain it.",
      "Cook seasoned chicken in a skillet, then slice it into bite-size pieces.",
      "Saute peppers and onion until tender, then add cream, parmesan, and Italian seasoning.",
      "Toss pasta and chicken with the sauce and portion into containers.",
    ],
  },
  {
    id: "beefy-baked-ziti",
    name: "Beefy Baked Ziti",
    tags: ["Italian", "Meal prep", "No fish"],
    time: "45 min",
    servings: 6,
    ingredients: [
      { name: "Ground beef", amount: "1 lb", category: "Protein" },
      { name: "Ziti pasta", amount: "16 oz", category: "Pantry" },
      { name: "Marinara sauce", amount: "1 jar", category: "Pantry" },
      { name: "Mozzarella", amount: "2 cups", category: "Dairy" },
      { name: "Ricotta", amount: "1 cup", category: "Dairy" },
      { name: "Yellow onion", amount: "1", category: "Produce" },
      { name: "Italian seasoning", amount: "1 tbsp", category: "Pantry" },
    ],
    instructions: [
      "Boil ziti until just shy of al dente and drain it.",
      "Brown ground beef with diced onion, then stir in marinara and Italian seasoning.",
      "Layer pasta, sauce, ricotta, and mozzarella in a baking dish.",
      "Bake until bubbling, then cool slightly before portioning.",
    ],
  },
  {
    id: "bbq-chicken-corn-bowls",
    name: "BBQ Chicken Corn Bowls",
    tags: ["American", "Meal prep", "No fish"],
    time: "30 min",
    servings: 4,
    ingredients: [
      { name: "Chicken breast", amount: "1.5 lb", category: "Protein" },
      { name: "White rice", amount: "2 cups", category: "Pantry" },
      { name: "Corn", amount: "2 cups", category: "Pantry" },
      { name: "Bell peppers", amount: "2", category: "Produce" },
      { name: "Yellow onion", amount: "1", category: "Produce" },
      { name: "BBQ sauce", amount: "1 cup", category: "Pantry" },
      { name: "Cheddar cheese", amount: "1 cup", category: "Dairy" },
    ],
    instructions: [
      "Cook the rice and portion it as the base for each bowl.",
      "Season and cook the chicken until done, then toss it with BBQ sauce.",
      "Saute peppers and onion until tender, then warm the corn.",
      "Build bowls with rice, BBQ chicken, peppers, onion, corn, and cheddar cheese.",
    ],
  },
  {
    id: "cheeseburger-rice-bowls",
    name: "Cheeseburger Rice Bowls",
    tags: ["American", "Meal prep", "No fish"],
    time: "25 min",
    servings: 4,
    ingredients: [
      { name: "Ground beef", amount: "1 lb", category: "Protein" },
      { name: "White rice", amount: "2 cups", category: "Pantry" },
      { name: "Yellow onion", amount: "1", category: "Produce" },
      { name: "Corn", amount: "1 cup", category: "Pantry" },
      { name: "Cheddar cheese", amount: "1 cup", category: "Dairy" },
      { name: "Pickles", amount: "1/2 cup", category: "Pantry" },
      { name: "Burger sauce", amount: "1/2 cup", category: "Pantry" },
    ],
    instructions: [
      "Cook the rice and divide it into meal prep containers.",
      "Brown ground beef with diced onion, then drain excess fat if needed.",
      "Warm the corn and stir it into the beef or keep it as a separate bowl topping.",
      "Top rice with beef, cheddar, pickles, and burger sauce before serving.",
    ],
  },
  {
    id: "beef-quesadilla-bowls",
    name: "Beef Quesadilla Bowls",
    tags: ["Mexican", "Meal prep", "No fish"],
    time: "30 min",
    servings: 4,
    ingredients: [
      { name: "Ground beef", amount: "1 lb", category: "Protein" },
      { name: "White rice", amount: "2 cups", category: "Pantry" },
      { name: "Flour tortillas", amount: "4", category: "Bakery" },
      { name: "Bell peppers", amount: "2", category: "Produce" },
      { name: "Yellow onion", amount: "1", category: "Produce" },
      { name: "Corn", amount: "1 cup", category: "Pantry" },
      { name: "Cheddar cheese", amount: "1.5 cups", category: "Dairy" },
      { name: "Salsa", amount: "1 jar", category: "Pantry" },
    ],
    instructions: [
      "Cook rice for the bowl base.",
      "Brown ground beef, then add peppers, onion, corn, and salsa.",
      "Toast tortillas with cheddar until crisp, then cut them into strips.",
      "Portion rice and beef mixture into containers and top with tortilla strips.",
    ],
  },
  {
    id: "chicken-enchilada-rice-bake",
    name: "Chicken Enchilada Rice Bake",
    tags: ["Mexican", "Meal prep", "No fish"],
    time: "40 min",
    servings: 5,
    ingredients: [
      { name: "Chicken breast", amount: "1.5 lb", category: "Protein" },
      { name: "White rice", amount: "2 cups", category: "Pantry" },
      { name: "Enchilada sauce", amount: "1 can", category: "Pantry" },
      { name: "Bell peppers", amount: "2", category: "Produce" },
      { name: "Yellow onion", amount: "1", category: "Produce" },
      { name: "Corn", amount: "1 cup", category: "Pantry" },
      { name: "Cheddar cheese", amount: "1.5 cups", category: "Dairy" },
    ],
    instructions: [
      "Cook and shred the chicken, then cook rice separately.",
      "Saute peppers and onion until tender.",
      "Combine chicken, rice, peppers, onion, corn, enchilada sauce, and half the cheese.",
      "Bake with remaining cheese until hot and bubbling.",
    ],
  },
  {
    id: "steak-fajita-wraps",
    name: "Steak Fajita Wraps",
    tags: ["Mexican", "Meal prep", "No fish"],
    time: "30 min",
    servings: 4,
    ingredients: [
      { name: "Steak strips", amount: "1.25 lb", category: "Protein" },
      { name: "Flour tortillas", amount: "8", category: "Bakery" },
      { name: "Bell peppers", amount: "3", category: "Produce" },
      { name: "Yellow onion", amount: "1", category: "Produce" },
      { name: "Corn", amount: "1 cup", category: "Pantry" },
      { name: "Cheddar cheese", amount: "1 cup", category: "Dairy" },
      { name: "Taco seasoning", amount: "1 packet", category: "Pantry" },
    ],
    instructions: [
      "Season steak strips with taco seasoning and sear quickly in a hot skillet.",
      "Saute peppers and onion until browned at the edges, then warm the corn.",
      "Fill tortillas with steak, vegetables, corn, and cheddar.",
      "Wrap tightly for meal prep or store fillings separately for fresher tortillas.",
    ],
  },
  {
    id: "chicken-ranch-rice-bowls",
    name: "Chicken Ranch Rice Bowls",
    tags: ["American", "Meal prep", "No fish"],
    time: "30 min",
    servings: 4,
    ingredients: [
      { name: "Chicken breast", amount: "1.5 lb", category: "Protein" },
      { name: "White rice", amount: "2 cups", category: "Pantry" },
      { name: "Corn", amount: "1.5 cups", category: "Pantry" },
      { name: "Bell peppers", amount: "2", category: "Produce" },
      { name: "Cheddar cheese", amount: "1 cup", category: "Dairy" },
      { name: "Ranch seasoning", amount: "1 packet", category: "Pantry" },
      { name: "Ranch dressing", amount: "1/2 cup", category: "Dairy" },
    ],
    instructions: [
      "Cook rice and divide it into containers.",
      "Season chicken with ranch seasoning and cook until done.",
      "Saute peppers and warm corn while the chicken rests.",
      "Build bowls with rice, chicken, peppers, corn, cheddar, and ranch dressing.",
    ],
  },
  {
    id: "italian-chicken-rice-skillet",
    name: "Italian Chicken Rice Skillet",
    tags: ["Italian", "Meal prep", "No fish"],
    time: "30 min",
    servings: 4,
    ingredients: [
      { name: "Chicken breast", amount: "1.5 lb", category: "Protein" },
      { name: "White rice", amount: "2 cups", category: "Pantry" },
      { name: "Bell peppers", amount: "2", category: "Produce" },
      { name: "Yellow onion", amount: "1", category: "Produce" },
      { name: "Marinara sauce", amount: "1 jar", category: "Pantry" },
      { name: "Mozzarella", amount: "1 cup", category: "Dairy" },
      { name: "Italian seasoning", amount: "1 tbsp", category: "Pantry" },
    ],
    instructions: [
      "Cook rice and set it aside as the base.",
      "Cook seasoned chicken in a skillet, then slice it into bite-size pieces.",
      "Saute peppers and onion until tender, then stir in marinara.",
      "Portion rice, chicken, sauce, vegetables, and mozzarella into containers.",
    ],
  },
  {
    id: "pepperoni-pasta-bake",
    name: "Pepperoni Pasta Bake",
    tags: ["Italian", "Meal prep", "No fish"],
    time: "40 min",
    servings: 5,
    ingredients: [
      { name: "Turkey pepperoni", amount: "5 oz", category: "Protein" },
      { name: "Penne pasta", amount: "16 oz", category: "Pantry" },
      { name: "Marinara sauce", amount: "1 jar", category: "Pantry" },
      { name: "Mozzarella", amount: "2 cups", category: "Dairy" },
      { name: "Bell peppers", amount: "2", category: "Produce" },
      { name: "Yellow onion", amount: "1", category: "Produce" },
      { name: "Italian seasoning", amount: "1 tbsp", category: "Pantry" },
    ],
    instructions: [
      "Boil pasta until just al dente and drain it.",
      "Saute peppers and onion, then stir in marinara and Italian seasoning.",
      "Combine pasta, sauce, pepperoni, and half the mozzarella in a baking dish.",
      "Top with remaining mozzarella and bake until melted and bubbly.",
    ],
  },
  {
    id: "chicken-alfredo-corn-pasta",
    name: "Chicken Alfredo Corn Pasta",
    tags: ["Italian", "Meal prep", "No fish"],
    time: "35 min",
    servings: 4,
    ingredients: [
      { name: "Chicken breast", amount: "1.5 lb", category: "Protein" },
      { name: "Penne pasta", amount: "12 oz", category: "Pantry" },
      { name: "Corn", amount: "1 cup", category: "Pantry" },
      { name: "Heavy cream", amount: "1 cup", category: "Dairy" },
      { name: "Parmesan", amount: "3/4 cup", category: "Dairy" },
      { name: "Mozzarella", amount: "1/2 cup", category: "Dairy" },
      { name: "Italian seasoning", amount: "1 tbsp", category: "Pantry" },
    ],
    instructions: [
      "Cook pasta until al dente and reserve a splash of pasta water.",
      "Cook seasoned chicken, then slice it.",
      "Simmer cream, parmesan, mozzarella, corn, and Italian seasoning into a sauce.",
      "Toss pasta and chicken with the sauce, thinning with pasta water if needed.",
    ],
  },
  {
    id: "sausage-mozzarella-rice-bowls",
    name: "Sausage Mozzarella Rice Bowls",
    tags: ["Italian", "Meal prep", "No fish"],
    time: "30 min",
    servings: 4,
    ingredients: [
      { name: "Italian sausage", amount: "1 lb", category: "Protein" },
      { name: "White rice", amount: "2 cups", category: "Pantry" },
      { name: "Bell peppers", amount: "3", category: "Produce" },
      { name: "Yellow onion", amount: "1", category: "Produce" },
      { name: "Marinara sauce", amount: "1 jar", category: "Pantry" },
      { name: "Mozzarella", amount: "1 cup", category: "Dairy" },
      { name: "Italian seasoning", amount: "1 tbsp", category: "Pantry" },
    ],
    instructions: [
      "Cook rice and divide it into containers.",
      "Brown sausage in a skillet, breaking it into pieces.",
      "Add peppers and onion, then cook until tender and stir in marinara.",
      "Spoon sausage mixture over rice and top with mozzarella.",
    ],
  },
  {
    id: "turkey-bolognese-pasta",
    name: "Turkey Bolognese Pasta",
    tags: ["Italian", "Meal prep", "No fish"],
    time: "35 min",
    servings: 4,
    ingredients: [
      { name: "Ground turkey", amount: "1 lb", category: "Protein" },
      { name: "Penne pasta", amount: "12 oz", category: "Pantry" },
      { name: "Marinara sauce", amount: "1 jar", category: "Pantry" },
      { name: "Yellow onion", amount: "1", category: "Produce" },
      { name: "Bell peppers", amount: "2", category: "Produce" },
      { name: "Parmesan", amount: "1/2 cup", category: "Dairy" },
      { name: "Italian seasoning", amount: "1 tbsp", category: "Pantry" },
    ],
    instructions: [
      "Boil pasta until al dente and drain it.",
      "Brown ground turkey with onion and peppers.",
      "Stir in marinara and Italian seasoning, then simmer briefly.",
      "Portion pasta with sauce and top with parmesan.",
    ],
  },
  {
    id: "chicken-taco-pasta",
    name: "Chicken Taco Pasta",
    tags: ["Mexican", "Meal prep", "No fish"],
    time: "30 min",
    servings: 4,
    ingredients: [
      { name: "Chicken breast", amount: "1.5 lb", category: "Protein" },
      { name: "Penne pasta", amount: "12 oz", category: "Pantry" },
      { name: "Bell peppers", amount: "2", category: "Produce" },
      { name: "Yellow onion", amount: "1", category: "Produce" },
      { name: "Corn", amount: "1 cup", category: "Pantry" },
      { name: "Cheddar cheese", amount: "1 cup", category: "Dairy" },
      { name: "Taco seasoning", amount: "1 packet", category: "Pantry" },
    ],
    instructions: [
      "Cook pasta until al dente and drain it.",
      "Cook taco-seasoned chicken, then dice it.",
      "Saute peppers and onion, then stir in corn, pasta, chicken, and cheese.",
      "Portion into containers and add salsa when serving if you like.",
    ],
  },
  {
    id: "turkey-enchilada-bowls",
    name: "Turkey Enchilada Bowls",
    tags: ["Mexican", "Meal prep", "No fish"],
    time: "30 min",
    servings: 4,
    ingredients: [
      { name: "Ground turkey", amount: "1 lb", category: "Protein" },
      { name: "White rice", amount: "2 cups", category: "Pantry" },
      { name: "Enchilada sauce", amount: "1 can", category: "Pantry" },
      { name: "Bell peppers", amount: "2", category: "Produce" },
      { name: "Yellow onion", amount: "1", category: "Produce" },
      { name: "Corn", amount: "1 cup", category: "Pantry" },
      { name: "Cheddar cheese", amount: "1 cup", category: "Dairy" },
    ],
    instructions: [
      "Cook rice for the bowl base.",
      "Brown turkey with peppers and onion.",
      "Stir in corn and enchilada sauce, then simmer until thickened.",
      "Serve over rice with cheddar cheese.",
    ],
  },
  {
    id: "chicken-quesadilla-wraps",
    name: "Chicken Quesadilla Wraps",
    tags: ["Mexican", "Meal prep", "No fish"],
    time: "25 min",
    servings: 4,
    ingredients: [
      { name: "Chicken breast", amount: "1.25 lb", category: "Protein" },
      { name: "Flour tortillas", amount: "8", category: "Bakery" },
      { name: "Bell peppers", amount: "2", category: "Produce" },
      { name: "Yellow onion", amount: "1", category: "Produce" },
      { name: "Corn", amount: "1 cup", category: "Pantry" },
      { name: "Cheddar cheese", amount: "1.5 cups", category: "Dairy" },
      { name: "Taco seasoning", amount: "1 packet", category: "Pantry" },
    ],
    instructions: [
      "Cook taco-seasoned chicken and shred or dice it.",
      "Saute peppers and onion, then warm the corn.",
      "Fill tortillas with chicken, vegetables, corn, and cheddar.",
      "Toast each wrap in a skillet until the cheese melts.",
    ],
  },
  {
    id: "beef-taco-corn-skillet",
    name: "Beef Taco Corn Skillet",
    tags: ["Mexican", "Meal prep", "No fish"],
    time: "25 min",
    servings: 4,
    ingredients: [
      { name: "Ground beef", amount: "1 lb", category: "Protein" },
      { name: "White rice", amount: "2 cups", category: "Pantry" },
      { name: "Corn", amount: "2 cups", category: "Pantry" },
      { name: "Bell peppers", amount: "2", category: "Produce" },
      { name: "Yellow onion", amount: "1", category: "Produce" },
      { name: "Cheddar cheese", amount: "1 cup", category: "Dairy" },
      { name: "Taco seasoning", amount: "1 packet", category: "Pantry" },
    ],
    instructions: [
      "Cook rice and set it aside.",
      "Brown beef with taco seasoning, then drain if needed.",
      "Add peppers, onion, and corn, cooking until tender.",
      "Serve over rice and top with cheddar cheese.",
    ],
  },
  {
    id: "steak-salsa-rice-bowls",
    name: "Steak Salsa Rice Bowls",
    tags: ["Mexican", "Meal prep", "No fish"],
    time: "30 min",
    servings: 4,
    ingredients: [
      { name: "Steak strips", amount: "1.25 lb", category: "Protein" },
      { name: "White rice", amount: "2 cups", category: "Pantry" },
      { name: "Bell peppers", amount: "3", category: "Produce" },
      { name: "Yellow onion", amount: "1", category: "Produce" },
      { name: "Corn", amount: "1 cup", category: "Pantry" },
      { name: "Salsa", amount: "1 jar", category: "Pantry" },
      { name: "Cheddar cheese", amount: "1 cup", category: "Dairy" },
    ],
    instructions: [
      "Cook rice and portion it into containers.",
      "Sear steak strips quickly, then remove them from the pan.",
      "Saute peppers and onion, then warm the corn.",
      "Build bowls with rice, steak, vegetables, salsa, and cheddar.",
    ],
  },
  {
    id: "bbq-turkey-burger-bowls",
    name: "BBQ Turkey Burger Bowls",
    tags: ["American", "Meal prep", "No fish"],
    time: "30 min",
    servings: 4,
    ingredients: [
      { name: "Ground turkey", amount: "1 lb", category: "Protein" },
      { name: "White rice", amount: "2 cups", category: "Pantry" },
      { name: "Corn", amount: "1 cup", category: "Pantry" },
      { name: "Yellow onion", amount: "1", category: "Produce" },
      { name: "Cheddar cheese", amount: "1 cup", category: "Dairy" },
      { name: "BBQ sauce", amount: "1 cup", category: "Pantry" },
      { name: "Pickles", amount: "1/2 cup", category: "Pantry" },
    ],
    instructions: [
      "Cook rice and divide it into containers.",
      "Brown ground turkey with onion, then stir in BBQ sauce.",
      "Warm corn and add it to the bowls.",
      "Top with turkey, cheddar, and pickles.",
    ],
  },
  {
    id: "chicken-mac-bowls",
    name: "Chicken Mac Bowls",
    tags: ["American", "Meal prep", "No fish"],
    time: "35 min",
    servings: 4,
    ingredients: [
      { name: "Chicken breast", amount: "1.5 lb", category: "Protein" },
      { name: "Elbow pasta", amount: "12 oz", category: "Pantry" },
      { name: "Cheddar cheese", amount: "2 cups", category: "Dairy" },
      { name: "Milk", amount: "1 cup", category: "Dairy" },
      { name: "Corn", amount: "1 cup", category: "Pantry" },
      { name: "Bell peppers", amount: "2", category: "Produce" },
      { name: "Ranch seasoning", amount: "1 packet", category: "Pantry" },
    ],
    instructions: [
      "Cook pasta and drain it.",
      "Cook ranch-seasoned chicken, then dice it.",
      "Melt cheddar with milk into a quick sauce, then stir in pasta and corn.",
      "Portion with chicken and sauteed peppers.",
    ],
  },
  {
    id: "sloppy-joe-rice-bowls",
    name: "Sloppy Joe Rice Bowls",
    tags: ["American", "Meal prep", "No fish"],
    time: "25 min",
    servings: 4,
    ingredients: [
      { name: "Ground beef", amount: "1 lb", category: "Protein" },
      { name: "White rice", amount: "2 cups", category: "Pantry" },
      { name: "Bell peppers", amount: "2", category: "Produce" },
      { name: "Yellow onion", amount: "1", category: "Produce" },
      { name: "Corn", amount: "1 cup", category: "Pantry" },
      { name: "Sloppy joe sauce", amount: "1 can", category: "Pantry" },
      { name: "Cheddar cheese", amount: "1 cup", category: "Dairy" },
    ],
    instructions: [
      "Cook rice and portion it into containers.",
      "Brown beef with peppers and onion.",
      "Stir in sloppy joe sauce and corn, then simmer until thick.",
      "Serve over rice with cheddar cheese.",
    ],
  },
  {
    id: "loaded-chicken-potato-bowls",
    name: "Loaded Chicken Potato Bowls",
    tags: ["American", "Meal prep", "No fish"],
    time: "40 min",
    servings: 4,
    ingredients: [
      { name: "Chicken breast", amount: "1.5 lb", category: "Protein" },
      { name: "Baby potatoes", amount: "1.5 lb", category: "Produce" },
      { name: "Corn", amount: "1 cup", category: "Pantry" },
      { name: "Cheddar cheese", amount: "1 cup", category: "Dairy" },
      { name: "Ranch dressing", amount: "1/2 cup", category: "Dairy" },
      { name: "BBQ sauce", amount: "1/2 cup", category: "Pantry" },
      { name: "Bell peppers", amount: "2", category: "Produce" },
    ],
    instructions: [
      "Roast diced potatoes until tender and browned.",
      "Cook chicken and toss it with BBQ sauce.",
      "Saute peppers and warm the corn.",
      "Build bowls with potatoes, chicken, peppers, corn, cheddar, and ranch.",
    ],
  },
  {
    id: "cheddar-beef-pasta",
    name: "Cheddar Beef Pasta",
    tags: ["American", "Meal prep", "No fish"],
    time: "30 min",
    servings: 4,
    ingredients: [
      { name: "Ground beef", amount: "1 lb", category: "Protein" },
      { name: "Elbow pasta", amount: "12 oz", category: "Pantry" },
      { name: "Cheddar cheese", amount: "2 cups", category: "Dairy" },
      { name: "Milk", amount: "1 cup", category: "Dairy" },
      { name: "Yellow onion", amount: "1", category: "Produce" },
      { name: "Corn", amount: "1 cup", category: "Pantry" },
      { name: "Burger sauce", amount: "1/2 cup", category: "Pantry" },
    ],
    instructions: [
      "Boil pasta until al dente and drain it.",
      "Brown ground beef with onion, then stir in corn.",
      "Make a cheddar sauce with milk and cheese.",
      "Combine pasta, beef, sauce, and burger sauce, then portion.",
    ],
  },
  {
    id: "buffalo-chicken-rice-bowls",
    name: "Buffalo Chicken Rice Bowls",
    tags: ["American", "Meal prep", "No fish"],
    time: "30 min",
    servings: 4,
    ingredients: [
      { name: "Chicken breast", amount: "1.5 lb", category: "Protein" },
      { name: "White rice", amount: "2 cups", category: "Pantry" },
      { name: "Corn", amount: "1 cup", category: "Pantry" },
      { name: "Bell peppers", amount: "2", category: "Produce" },
      { name: "Cheddar cheese", amount: "1 cup", category: "Dairy" },
      { name: "Buffalo sauce", amount: "1/2 cup", category: "Pantry" },
      { name: "Ranch dressing", amount: "1/2 cup", category: "Dairy" },
    ],
    instructions: [
      "Cook rice and divide it into containers.",
      "Cook chicken, then toss it with buffalo sauce.",
      "Saute peppers and warm corn.",
      "Build bowls with rice, chicken, vegetables, cheddar, and ranch dressing.",
    ],
  },
  {
    id: "turkey-cheddar-corn-skillet",
    name: "Turkey Cheddar Corn Skillet",
    tags: ["American", "Meal prep", "No fish"],
    time: "25 min",
    servings: 4,
    ingredients: [
      { name: "Ground turkey", amount: "1 lb", category: "Protein" },
      { name: "White rice", amount: "2 cups", category: "Pantry" },
      { name: "Corn", amount: "2 cups", category: "Pantry" },
      { name: "Bell peppers", amount: "2", category: "Produce" },
      { name: "Yellow onion", amount: "1", category: "Produce" },
      { name: "Cheddar cheese", amount: "1.5 cups", category: "Dairy" },
      { name: "Ranch seasoning", amount: "1 packet", category: "Pantry" },
    ],
    instructions: [
      "Cook rice and set it aside.",
      "Brown turkey with ranch seasoning, peppers, and onion.",
      "Stir in corn and cook until hot.",
      "Serve over rice with cheddar cheese melted on top.",
    ],
  },
];

const filters = ["All", "Italian", "Mexican", "American"];

const state = {
  activeFilter: filters.includes(localStorage.getItem("activeRecipeFilter"))
    ? localStorage.getItem("activeRecipeFilter")
    : "All",
  selectedRecipe: localStorage.getItem("selectedRecipe") || recipes[0].id,
  checked: new Set(JSON.parse(localStorage.getItem("checkedIngredients") || "[]")),
};

const recipeSelect = document.querySelector("#recipeSelect");
const tagFilters = document.querySelector("#tagFilters");
const groceryGroups = document.querySelector("#groceryGroups");
const instructionsList = document.querySelector("#instructionsList");
const summaryText = document.querySelector("#summaryText");
const recipeTitle = document.querySelector("#recipeTitle");
const recipeMeta = document.querySelector("#recipeMeta");
const progressText = document.querySelector("#progressText");
const progressFill = document.querySelector("#progressFill");
const resetButton = document.querySelector("#resetButton");

function saveState() {
  localStorage.setItem("activeRecipeFilter", state.activeFilter);
  localStorage.setItem("selectedRecipe", state.selectedRecipe);
  localStorage.setItem("checkedIngredients", JSON.stringify([...state.checked]));
}

function ingredientKey(recipeId, ingredient) {
  return `${recipeId}:${ingredient.category}:${ingredient.name}`.toLowerCase();
}

function getFilteredRecipes() {
  if (state.activeFilter === "All") return recipes;
  return recipes.filter((recipe) => recipe.tags.includes(state.activeFilter));
}

function syncSelectedRecipe() {
  const filteredRecipes = getFilteredRecipes();
  const selectedRecipeIsVisible = filteredRecipes.some((recipe) => recipe.id === state.selectedRecipe);

  if (!selectedRecipeIsVisible) {
    state.selectedRecipe = filteredRecipes[0]?.id || recipes[0].id;
  }
}

function renderFilters() {
  tagFilters.innerHTML = filters
    .map(
      (filter) => `
        <button class="tag-button ${state.activeFilter === filter ? "active" : ""}" type="button" data-filter="${filter}">
          ${filter}
        </button>
      `,
    )
    .join("");
}

function renderRecipes() {
  syncSelectedRecipe();
  recipeSelect.innerHTML = getFilteredRecipes()
    .map(
      (recipe) => `
        <option value="${recipe.id}" ${state.selectedRecipe === recipe.id ? "selected" : ""}>
          ${recipe.name}
        </option>
      `,
    )
    .join("");
}

function getSelectedRecipe() {
  return recipes.find((recipe) => recipe.id === state.selectedRecipe) || getFilteredRecipes()[0] || recipes[0];
}

function buildGroceryList(recipe) {
  return [...recipe.ingredients].sort((a, b) =>
    a.category === b.category ? a.name.localeCompare(b.name) : a.category.localeCompare(b.category),
  );
}

function renderGroceries() {
  const recipe = getSelectedRecipe();
  const items = buildGroceryList(recipe);
  const checkedVisibleItems = items.filter((item) => state.checked.has(ingredientKey(recipe.id, item))).length;
  const progress = items.length ? Math.round((checkedVisibleItems / items.length) * 100) : 0;
  const grouped = items.reduce((groups, item) => {
    const categoryItems = groups.get(item.category) || [];
    categoryItems.push(item);
    groups.set(item.category, categoryItems);
    return groups;
  }, new Map());

  summaryText.textContent = `${recipe.time} · ${recipe.servings} servings · ${items.length} ingredients`;
  recipeTitle.textContent = `${recipe.name} Grocery List`;
  recipeMeta.innerHTML = recipe.tags.map((tag) => `<span class="recipe-tag">${tag}</span>`).join("");
  progressText.textContent = `${progress}%`;
  progressFill.style.width = `${progress}%`;

  if (!items.length) {
    groceryGroups.innerHTML = `<div class="empty-state">Pick a recipe on the left to start a grocery checklist.</div>`;
    return;
  }

  groceryGroups.innerHTML = [...grouped.entries()]
    .map(([category, categoryItems]) => {
      const checkedCount = categoryItems.filter((item) => state.checked.has(ingredientKey(recipe.id, item))).length;

      return `
        <section class="category">
          <div class="category-header">
            <h3>${category}</h3>
            <span>${checkedCount}/${categoryItems.length} checked</span>
          </div>
          <div class="ingredient-list">
            ${categoryItems
              .map((item) => {
                const key = ingredientKey(recipe.id, item);
                const isChecked = state.checked.has(key);
                return `
                  <label class="ingredient-row ${isChecked ? "checked" : ""}">
                    <input type="checkbox" value="${key}" ${isChecked ? "checked" : ""} />
                    <span class="ingredient-name">
                      <span class="amount">${item.amount}</span> ${item.name}
                    </span>
                    <span class="ingredient-source">${recipe.name}</span>
                  </label>
                `;
              })
              .join("")}
          </div>
        </section>
      `;
    })
    .join("");

  instructionsList.innerHTML = recipe.instructions.map((step) => `<li>${step}</li>`).join("");
}

recipeSelect.addEventListener("change", (event) => {
  state.selectedRecipe = event.target.value;
  saveState();
  renderGroceries();
});

tagFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  state.activeFilter = button.dataset.filter;
  renderFilters();
  renderRecipes();
  saveState();
  renderGroceries();
});

groceryGroups.addEventListener("change", (event) => {
  if (!(event.target instanceof HTMLInputElement)) return;

  if (event.target.checked) {
    state.checked.add(event.target.value);
  } else {
    state.checked.delete(event.target.value);
  }

  saveState();
  renderGroceries();
});

resetButton.addEventListener("click", () => {
  state.checked.clear();
  saveState();
  renderGroceries();
});

renderFilters();
renderRecipes();
renderGroceries();

if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {
      // The app still works normally if offline caching is unavailable.
    });
  });
}
