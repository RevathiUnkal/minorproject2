
import express from 'express';
const router = express.Router();


const generateDietPlan = (age, weight, conditions, activityLevel) => {

  let breakfast = 'Oatmeal with fruits';
  let lunch = 'Grilled chicken with veggies';
  let dinner = 'Salmon with quinoa';
  let snacks = 'Nuts and fruits';

  if (activityLevel === 'high') {
    lunch = 'Chicken salad with avocado';
    dinner = 'Lean beef with rice';
  } else if (activityLevel === 'low') {
    lunch = 'Vegetable soup';
    dinner = 'Vegetable stir-fry';
  }

  return {
    breakfast,
    lunch,
    dinner,
    snacks,
  };
};

const generateWeeklyDietPlan = (age, weight, conditions, activityLevel) => {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const weeklyPlan = {};

  days.forEach(day => {
    // Vary the meals slightly for each day
    let breakfast = 'Oatmeal with fruits';
    let lunch = 'Grilled chicken with veggies';
    let dinner = 'Salmon with quinoa';
    let snacks = 'Nuts and fruits';

    if (activityLevel === 'high') {
      const lunchOptions = ['Chicken salad with avocado', 'Turkey wrap with veggies', 'Grilled fish with quinoa'];
      const dinnerOptions = ['Lean beef with rice', 'Tuna steak with sweet potato', 'Chicken stir-fry'];
      lunch = lunchOptions[Math.floor(Math.random() * lunchOptions.length)];
      dinner = dinnerOptions[Math.floor(Math.random() * dinnerOptions.length)];
    } else if (activityLevel === 'low') {
      const lunchOptions = ['Vegetable soup', 'Lentil soup', 'Quinoa salad'];
      const dinnerOptions = ['Vegetable stir-fry', 'Tofu curry', 'Bean chili'];
      lunch = lunchOptions[Math.floor(Math.random() * lunchOptions.length)];
      dinner = dinnerOptions[Math.floor(Math.random() * dinnerOptions.length)];
    } else {
      // Medium activity - mix of options
      const lunchOptions = ['Grilled chicken with veggies', 'Turkey sandwich', 'Fish tacos'];
      const dinnerOptions = ['Salmon with quinoa', 'Beef stir-fry', 'Chicken pasta'];
      lunch = lunchOptions[Math.floor(Math.random() * lunchOptions.length)];
      dinner = dinnerOptions[Math.floor(Math.random() * dinnerOptions.length)];
    }

    // Vary breakfast and snacks by day
    const breakfastOptions = ['Oatmeal with fruits', 'Greek yogurt with berries', 'Whole grain toast with avocado', 'Smoothie bowl'];
    const snackOptions = ['Nuts and fruits', 'Apple with peanut butter', 'Carrot sticks with hummus', 'Yogurt'];

    breakfast = breakfastOptions[Math.floor(Math.random() * breakfastOptions.length)];
    snacks = snackOptions[Math.floor(Math.random() * snackOptions.length)];

    weeklyPlan[day] = {
      breakfast,
      lunch,
      dinner,
      snacks,
    };
  });

  return weeklyPlan;
};

// POST route to generate diet plan
router.post("/diet-plan", (req, res) => {
  const { age, weight, conditions, activityLevel, planType } = req.body;

  if (!age || !weight || !activityLevel) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  let dietPlan;
  if (planType === 'weekly') {
    // Generate weekly diet plan
    dietPlan = generateWeeklyDietPlan(age, weight, conditions, activityLevel);
  } else {
    // Generate daily diet plan (default)
    dietPlan = generateDietPlan(age, weight, conditions, activityLevel);
  }

  res.json({ planType: planType || 'daily', plan: dietPlan });
});

export default router;
