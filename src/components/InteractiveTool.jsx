import { useState } from 'react';
import { Sparkles, Calculator, RotateCcw, Weight, Scale } from 'lucide-react';
import Reveal from './Reveal';

const activityMultipliers = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  extreme: 1.9,
};

const macroPatternClass = {
  protein: 'bg-(--ink)',
  carbs: 'bg-[repeating-linear-gradient(45deg,var(--ink)_0,var(--ink)_4px,transparent_4px,transparent_8px)]',
  fat: 'bg-(--muted-2)',
};

const macroSwatchClass = {
  protein: 'bg-(--ink)',
  carbs: 'bg-[repeating-linear-gradient(45deg,var(--ink)_0,var(--ink)_2px,transparent_2px,transparent_4px)] border border-(--ink)',
  fat: 'bg-(--muted-2)',
};

export default function InteractiveTool() {
  const [weight, setWeight] = useState(75);
  const [height, setHeight] = useState(175);
  const [age, setAge] = useState(25);
  const [gender, setGender] = useState('male');
  const [activity, setActivity] = useState('moderate');
  const [goal, setGoal] = useState('lose');
  const [results, setResults] = useState(null);

  const calculateMetrics = (e) => {
    e.preventDefault();

    const heightInMeters = height / 100;
    const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);

    let bmiCategory;
    if (bmiValue < 18.5) bmiCategory = 'Underweight';
    else if (bmiValue < 25) bmiCategory = 'Normal Weight';
    else if (bmiValue < 30) bmiCategory = 'Overweight';
    else bmiCategory = 'Obese';

    let bmr = gender === 'male' ? 10 * weight + 6.25 * height - 5 * age + 5 : 10 * weight + 6.25 * height - 5 * age - 161;

    const tdeeValue = Math.round(bmr * activityMultipliers[activity]);

    let targetCalories = tdeeValue;
    if (goal === 'lose') targetCalories = tdeeValue - 500;
    else if (goal === 'gain') targetCalories = tdeeValue + 350;

    const proteinGrams = Math.round(weight * 2.2);
    const proteinCalories = proteinGrams * 4;

    const fatCalories = Math.round(targetCalories * 0.25);
    const fatGrams = Math.round(fatCalories / 9);

    const carbCalories = targetCalories - proteinCalories - fatCalories;
    const carbGrams = Math.max(0, Math.round(carbCalories / 4));

    setResults({
      bmi: bmiValue,
      category: bmiCategory,
      bmr: Math.round(bmr),
      tdee: tdeeValue,
      targetCalories,
      macros: {
        protein: proteinGrams,
        fat: fatGrams,
        carbs: carbGrams,
        percentages: {
          protein: Math.round((proteinCalories / targetCalories) * 100),
          fat: Math.round((fatCalories / targetCalories) * 100),
          carbs: Math.round((carbCalories / targetCalories) * 100),
        },
      },
    });
  };

  const resetCalculator = () => {
    setWeight(75);
    setHeight(175);
    setAge(25);
    setGender('male');
    setActivity('moderate');
    setGoal('lose');
    setResults(null);
  };

  return (
    <section id="calculator" className="py-20 sm:py-28 border-t border-(--border) relative">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <Reveal as="div" className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest text-(--muted) font-mono mb-3">Fitness + IT Mashup</h2>
          <p className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-(--ink-strong)">Nutrition & Macro Calculator</p>
          <p className="text-(--muted) font-light mt-3 text-sm">
            An interactive tool that compiles body metrics into a structured nutrition target. Try it out.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Inputs */}
          <Reveal
            as="form"
            onSubmit={calculateMetrics}
            className="lg:col-span-5 p-8 rounded-2xl glass-card text-left space-y-6"
          >
            <div className="flex items-center justify-between pb-4 border-b border-(--border)">
              <h3 className="font-semibold text-(--ink-strong) flex items-center gap-2">
                <Calculator className="w-5 h-5" aria-hidden="true" />
                Input Parameters
              </h3>
              <button
                type="button"
                onClick={resetCalculator}
                className="text-(--muted) hover:text-(--ink-strong) transition-colors p-1 cursor-pointer"
                aria-label="Reset calculator"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <fieldset>
              <legend className="block text-xs font-mono uppercase tracking-wider text-(--muted) mb-2">Gender</legend>
              <div className="grid grid-cols-2 gap-3">
                {['male', 'female'].map((g) => (
                  <button
                    key={g}
                    type="button"
                    aria-pressed={gender === g}
                    onClick={() => setGender(g)}
                    className={`py-2 px-4 rounded-xl text-sm font-semibold transition-all border cursor-pointer capitalize ${
                      gender === g
                        ? 'bg-(--ink) border-(--ink) text-(--bg)'
                        : 'bg-(--bg)/40 border-(--border) text-(--muted) hover:text-(--ink-strong)'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label htmlFor="weight" className="text-xs font-mono uppercase tracking-wider text-(--muted)">
                    Weight
                  </label>
                  <span className="text-sm font-bold text-(--ink-strong)">{weight} kg</span>
                </div>
                <input
                  id="weight"
                  type="range"
                  min="40"
                  max="150"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full h-1.5 rounded bg-(--border) accent-(--ink)"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label htmlFor="height" className="text-xs font-mono uppercase tracking-wider text-(--muted)">
                    Height
                  </label>
                  <span className="text-sm font-bold text-(--ink-strong)">{height} cm</span>
                </div>
                <input
                  id="height"
                  type="range"
                  min="130"
                  max="220"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full h-1.5 rounded bg-(--border) accent-(--ink)"
                />
              </div>
            </div>

            <div>
              <label htmlFor="age" className="block text-xs font-mono uppercase tracking-wider text-(--muted) mb-2">
                Age (years)
              </label>
              <input
                id="age"
                type="number"
                min="10"
                max="90"
                value={age}
                onChange={(e) => {
                  const raw = e.target.value;
                  setAge(raw === '' ? '' : Number(raw));
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-(--bg)/60 border border-(--border) text-(--ink-strong) text-sm focus:outline-none focus:border-(--border-strong)"
                required
              />
            </div>

            <div>
              <label htmlFor="activity" className="block text-xs font-mono uppercase tracking-wider text-(--muted) mb-2">
                Activity Level
              </label>
              <select
                id="activity"
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
                className="w-full py-2.5 px-4 rounded-xl bg-(--bg)/60 border border-(--border) text-(--ink-strong) text-sm focus:outline-none focus:border-(--border-strong) cursor-pointer"
              >
                <option value="sedentary">Sedentary (No exercise)</option>
                <option value="light">Lightly Active (1-3 hrs/wk)</option>
                <option value="moderate">Moderately Active (3-5 hrs/wk)</option>
                <option value="active">Very Active (6-7 hrs/wk)</option>
                <option value="extreme">Athlete / Physical Job</option>
              </select>
            </div>

            <fieldset>
              <legend className="block text-xs font-mono uppercase tracking-wider text-(--muted) mb-2">
                Fitness Goal
              </legend>
              <div className="grid grid-cols-3 gap-2">
                {['lose', 'maintain', 'gain'].map((g) => (
                  <button
                    key={g}
                    type="button"
                    aria-pressed={goal === g}
                    onClick={() => setGoal(g)}
                    className={`py-2 px-1 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all border cursor-pointer ${
                      goal === g
                        ? 'bg-(--ink) border-(--ink) text-(--bg)'
                        : 'bg-(--bg)/40 border-(--border) text-(--muted) hover:text-(--ink-strong)'
                    }`}
                  >
                    {g === 'lose' ? 'Lose Fat' : g === 'maintain' ? 'Maintain' : 'Gain Muscle'}
                  </button>
                ))}
              </div>
            </fieldset>

            <button
              type="submit"
              className="w-full py-3 rounded-xl font-bold bg-(--ink) text-(--bg) hover:opacity-90 transition-opacity cursor-pointer text-center"
            >
              Calculate My Numbers
            </button>
          </Reveal>

          {/* Results */}
          <div className="lg:col-span-7 h-full flex flex-col">
            {results ? (
              <div className="p-8 rounded-2xl glass-card text-left space-y-8 flex-1 animate-fadeIn" aria-live="polite">
                <div className="flex items-center gap-2 pb-4 border-b border-(--border)">
                  <Sparkles className="w-5 h-5 text-(--ink)" aria-hidden="true" />
                  <h3 className="font-semibold text-(--ink-strong)">Your Nutrition Plan</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="p-5 rounded-xl bg-(--bg)/50 border border-(--border) flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-(--muted) mb-1">Body Mass Index</div>
                      <div className="text-4xl font-extrabold text-(--ink-strong)">{results.bmi}</div>
                    </div>
                    <div className="mt-4 flex items-center gap-2">
                      <Scale className="w-4 h-4 text-(--muted)" aria-hidden="true" />
                      <span className="text-sm font-semibold text-(--ink)">{results.category}</span>
                    </div>
                  </div>

                  <div className="p-5 rounded-xl bg-(--bg)/50 border border-(--border) flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-(--muted) mb-1">Daily Calorie Target</div>
                      <div className="text-4xl font-extrabold text-(--ink-strong)">
                        {results.targetCalories} <span className="text-sm font-medium text-(--muted) font-sans">kcal</span>
                      </div>
                    </div>
                    <div className="mt-4 text-xs text-(--muted)">
                      BMR: {results.bmr} kcal &middot; TDEE: {results.tdee} kcal
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-(--ink-strong) mb-4">Target Daily Macronutrients</h4>
                  <div className="space-y-4">
                    {['protein', 'carbs', 'fat'].map((macro) => (
                      <div key={macro}>
                        <div className="flex justify-between items-center text-xs mb-1">
                          <span className="font-semibold text-(--ink-strong) flex items-center gap-1.5 capitalize">
                            <span className={`w-2.5 h-2.5 rounded-sm inline-block ${macroSwatchClass[macro]}`} aria-hidden="true" />
                            {macro}
                          </span>
                          <span className="font-mono text-(--ink)">
                            {results.macros[macro]}g ({results.macros.percentages[macro]}%)
                          </span>
                        </div>
                        <div className="w-full h-2 rounded bg-(--border) overflow-hidden">
                          <div
                            className={`h-full rounded ${macroPatternClass[macro]}`}
                            style={{ width: `${results.macros.percentages[macro]}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-(--border) bg-(--surface)/50 text-xs text-(--ink) leading-relaxed">
                  <span className="font-bold text-(--ink-strong) uppercase tracking-wider block mb-1">Coach&apos;s Advice</span>
                  {goal === 'lose' &&
                    'Keep training intensity high. Focus on resistance training 3-4x weekly to preserve muscle mass while in a mild caloric deficit, and hit your protein target daily.'}
                  {goal === 'maintain' &&
                    'A great level for body recomposition. Focus on progressive overload in your lifts, and match your daily intake with your energy expenditure.'}
                  {goal === 'gain' &&
                    'Focus on a clean surplus. Increase training volume gradually, prioritize compound lifts, and sleep 7-8 hours to support recovery.'}
                </div>
              </div>
            ) : (
              <div className="p-8 rounded-2xl glass-card text-center border-dashed flex flex-col items-center justify-center min-h-[400px] flex-1">
                <div
                  className="w-16 h-16 rounded-full border border-(--border) flex items-center justify-center text-(--muted) mb-4"
                  aria-hidden="true"
                >
                  <Weight className="w-8 h-8" />
                </div>
                <h3 className="font-semibold text-(--ink-strong) mb-2">Awaiting Your Numbers</h3>
                <p className="text-sm text-(--muted) max-w-sm font-light">
                  Enter your body parameters on the left and calculate to see your customized nutrition plan.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
