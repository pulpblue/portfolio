"use client";

import { useState } from "react";
import { ArrowLeft, Calendar, Check, ChevronLeft, ChevronRight, RotateCcw, Sparkles } from "lucide-react";

const TIME_DAYS = ["WED 28", "THU 29", "FRI 1", "SAT 2"];
const MORNING_SLOTS = [
  "11:00 AM",
  "11:15 AM",
  "11:30 AM",
  "11:45 AM",
  "12:00 PM",
  "12:15 PM",
  "12:30 PM",
  "12:45 PM",
];
const EVENING_SLOTS = [
  "4:00 PM",
  "4:15 PM",
  "4:30 PM",
  "4:45 PM",
  "5:00 PM",
  "5:15 PM",
  "5:45 PM",
];

const STEP_LABELS = [
  "Welcome",
  "Basic Info",
  "Time Slots",
  "Dietician Intro",
  "Day's Schedule",
  "Lifestyle",
  "Cooking",
  "Pregnancy History",
  "Prenatal Yoga",
  "Fitness Timings",
  "Thank You",
];

export function OnboardingPrototype() {
  const [step, setStep] = useState(0);

  const [name, setName] = useState("Nikita Sharma");
  const [dob, setDob] = useState("08/17/2001");
  const [height, setHeight] = useState("5'4");
  const [presentWeight, setPresentWeight] = useState("64");
  const [beforeWeight, setBeforeWeight] = useState("58");
  const [edd, setEdd] = useState("08/17/2024");

  const [selectedDay, setSelectedDay] = useState("WED 28");
  const [selectedSlot, setSelectedSlot] = useState("11:30 AM");

  const [profession, setProfession] = useState("Working");
  const [shift, setShift] = useState("Night");
  const [wfh, setWfh] = useState("No");
  const [callTime, setCallTime] = useState("Morning (10 AM - 12 PM)");

  const [sleep, setSleep] = useState("6 To 7 Hours");
  const [water, setWater] = useState("2 To 3 Litres");
  const [teaCoffee, setTeaCoffee] = useState("Zero");
  const [junkFood, setJunkFood] = useState("Sometimes (2 To 3 Times Per Week)");

  const [stayWith, setStayWith] = useState("Nuclear Family");
  const [cooks, setCooks] = useState("Family Member");
  const [foodPref, setFoodPref] = useState("Non Vegetarian");
  const [likes, setLikes] = useState("Paneer, Apple, Egg");
  const [dislikes, setDislikes] = useState("Oats, Gourd");

  const [firstPreg, setFirstPreg] = useState("No");
  const [conditions, setConditions] = useState<string[]>([
    "Gestational Diabetes",
    "Thyroid",
  ]);

  const [yogaReady, setYogaReady] = useState(
    "Yes, Doctor Instructed For Yoga Classes"
  );
  const [fitnessSlot, setFitnessSlot] = useState(0);

  const toggleCondition = (cond: string) => {
    setConditions((prev) =>
      prev.includes(cond) ? prev.filter((c) => c !== cond) : [...prev, cond]
    );
  };

  const progressSegments = Math.min(step, 10);

  return (
    <div className="flex flex-col items-center rounded-2xl border border-black/10 bg-white p-6 sm:p-10">
      {/* Top Controls + Arrow Stepper */}
      <div className="mb-5 flex w-full max-w-[360px] flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-black/10 text-[#0a0a0a] disabled:opacity-30"
            aria-label="Previous step"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#666666]">
            {step + 1}/11 · {STEP_LABELS[step]}
          </span>
          <button
            type="button"
            onClick={() => setStep((s) => Math.min(10, s + 1))}
            disabled={step === 10}
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-black/10 text-[#0a0a0a] disabled:opacity-30"
            aria-label="Next step"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setStep(0)}
          className="inline-flex cursor-pointer items-center gap-1 text-xs text-[#666666] hover:text-[#0a0a0a]"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      {/* iPhone Frame */}
      <div className="w-full max-w-[350px] overflow-hidden rounded-[38px] border-[8px] border-[#0a0a0a] bg-white shadow-2xl">
        {/* Header / Progress */}
        {step > 0 && step < 10 ? (
          <div className="bg-[#f3efff] px-5 pt-3 pb-3">
            <div className="mb-2.5 flex items-center justify-between text-[11px] font-semibold text-[#0a0a0a]">
              <span>9:41</span>
              <div className="h-3 w-16 rounded-full bg-[#0a0a0a]" />
              <span>100%</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[#0a0a0a] hover:bg-black/5"
                aria-label="Back"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <div className="flex flex-1 gap-1">
                {Array.from({ length: 10 }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                      idx < progressSegments ? "bg-[#7c3aed]" : "bg-black/15"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div
            className={`flex items-center justify-between px-6 pt-3 pb-2 text-[11px] font-semibold ${
              step === 0
                ? "bg-[#edf6ec] text-[#0a0a0a]"
                : "bg-white text-[#0a0a0a]"
            }`}
          >
            <span>9:41</span>
            <div className="h-3 w-16 rounded-full bg-[#0a0a0a]" />
            <span>100%</span>
          </div>
        )}

        {/* Screen Body with smooth transition */}
        <div
          key={step}
          className="animate-step flex h-[560px] flex-col justify-between overflow-y-auto"
        >
          {/* SCREEN 1: WELCOME (Actual uploaded screen) */}
          {step === 0 && (
            <div className="relative h-full w-full overflow-hidden bg-[#edf6ec]">
              <img
                src="/images/onboarding-welcome.jpg"
                alt="Welcome To Dr. Neetu Subhadra's Pregnancy Careplan"
                className="h-full w-full object-cover object-center"
              />
              <button
                type="button"
                onClick={() => setStep(1)}
                aria-label="Book Your Consultation"
                className="absolute inset-x-5 top-[67.5%] h-[54px] cursor-pointer rounded-full bg-transparent outline-none"
              />
            </div>
          )}

          {/* SCREEN 2: TELL A BIT ABOUT YOURSELF */}
          {step === 1 && (
            <div className="flex flex-1 flex-col justify-between p-5">
              <div className="space-y-3">
                <div>
                  <h4 className="text-[18px] font-semibold leading-snug text-[#0a0a0a]">
                    Tell A Bit About Yourself
                  </h4>
                  <p className="mt-0.5 text-[12px] text-[#666666]">
                    Some basic info would help to know you better.
                  </p>
                </div>

                <div>
                  <label className="text-[11px] font-medium text-[#0a0a0a]">
                    Full name*
                  </label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-black/15 px-3 py-2 text-[12px] text-[#0a0a0a] outline-none focus:border-[#7c3aed]"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-medium text-[#0a0a0a]">
                    Your date of birth*
                  </label>
                  <div className="mt-1 flex items-center rounded-lg border border-black/15 px-3 py-2">
                    <input
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      className="w-full text-[12px] text-[#0a0a0a] outline-none"
                    />
                    <Calendar className="h-3.5 w-3.5 text-[#7c3aed]" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="text-[11px] font-medium text-[#0a0a0a]">
                      Height (ft&apos;in)
                    </label>
                    <input
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-black/15 px-2.5 py-2 text-[12px] text-[#0a0a0a] outline-none focus:border-[#7c3aed]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-medium text-[#0a0a0a]">
                      Present (KG)
                    </label>
                    <input
                      value={presentWeight}
                      onChange={(e) => setPresentWeight(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-black/15 px-2.5 py-2 text-[12px] text-[#0a0a0a] outline-none focus:border-[#7c3aed]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-medium text-[#0a0a0a]">
                      Pre-Preg (KG)
                    </label>
                    <input
                      value={beforeWeight}
                      onChange={(e) => setBeforeWeight(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-black/15 px-2.5 py-2 text-[12px] text-[#0a0a0a] outline-none focus:border-[#7c3aed]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-medium text-[#0a0a0a]">
                    Estimated date of delivery
                  </label>
                  <div className="mt-1 flex items-center rounded-lg border border-black/15 px-3 py-2">
                    <input
                      value={edd}
                      onChange={(e) => setEdd(e.target.value)}
                      className="w-full text-[12px] text-[#0a0a0a] outline-none"
                    />
                    <Calendar className="h-3.5 w-3.5 text-[#7c3aed]" />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="mt-4 w-full cursor-pointer rounded-full bg-[#7c3aed] py-3 text-[12px] font-semibold text-white transition-opacity hover:opacity-95"
              >
                Next
              </button>
            </div>
          )}

          {/* SCREEN 3: TIME SLOTS */}
          {step === 2 && (
            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <h4 className="text-[18px] font-semibold leading-snug text-[#0a0a0a]">
                  Choose From The Available Time Slots
                </h4>
                <p className="mt-0.5 text-[12px] text-[#666666]">
                  Your dietician will call you in the selected time slot.
                </p>

                <div className="mt-4 rounded-xl border border-black/10 p-3">
                  <div className="grid grid-cols-4 gap-1.5 border-b border-black/10 pb-2.5">
                    {TIME_DAYS.map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setSelectedDay(d)}
                        className={`cursor-pointer rounded-lg py-1.5 text-[10px] font-semibold transition-colors ${
                          selectedDay === d
                            ? "border border-[#7c3aed]/40 bg-[#f3efff] text-[#7c3aed]"
                            : "text-[#666666]"
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>

                  <p className="mt-3 text-[10px] font-semibold uppercase tracking-wider text-[#666666]">
                    Morning Slots
                  </p>
                  <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                    {MORNING_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`cursor-pointer rounded-lg border py-1.5 text-[10px] font-medium transition-colors ${
                          selectedSlot === slot
                            ? "border-[#7c3aed] bg-[#f3efff] text-[#7c3aed]"
                            : "border-black/10 text-[#0a0a0a]"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>

                  <p className="mt-3 text-[10px] font-semibold uppercase tracking-wider text-[#666666]">
                    Evening Slots
                  </p>
                  <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                    {EVENING_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`cursor-pointer rounded-lg border py-1.5 text-[10px] font-medium transition-colors ${
                          selectedSlot === slot
                            ? "border-[#7c3aed] bg-[#f3efff] text-[#7c3aed]"
                            : "border-black/10 text-[#0a0a0a]"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep(3)}
                className="mt-4 w-full cursor-pointer rounded-full bg-[#7c3aed] py-3 text-[12px] font-semibold text-white transition-opacity hover:opacity-95"
              >
                Confirm Time Slot
              </button>
            </div>
          )}

          {/* SCREEN 4: DIETICIAN HANDOFF */}
          {step === 3 && (
            <div className="flex flex-1 flex-col justify-center p-6">
              <div className="rounded-2xl bg-[#f3efff] p-5">
                <p className="font-mono text-[11px] font-medium text-[#7c3aed]">
                  {selectedDay} · {selectedSlot}
                </p>
                <h4 className="mt-2 text-[19px] font-semibold text-[#0a0a0a]">
                  Hi {name} 👋
                </h4>
                <p className="mt-1 text-[13px] font-medium text-[#0a0a0a]">
                  Thanks For Booking The Slot.
                </p>
                <p className="mt-3 text-[12px] leading-relaxed text-[#666666]">
                  I&apos;m Your Dietician{" "}
                  <strong className="text-[#0a0a0a]">
                    Michelle Christopher
                  </strong>
                  . Please complete your lifestyle profile to help me prepare
                  for the consult.
                </p>

                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="mt-5 w-full cursor-pointer rounded-full bg-[#7c3aed] py-3 text-[12px] font-semibold text-white transition-opacity hover:opacity-95"
                >
                  Complete Your Profile
                </button>
              </div>
            </div>
          )}

          {/* SCREEN 5: DAY'S SCHEDULE */}
          {step === 4 && (
            <div className="flex flex-1 flex-col justify-between p-5">
              <div className="space-y-3.5">
                <div>
                  <h4 className="text-[18px] font-semibold leading-snug text-[#0a0a0a]">
                    Let&apos;s Understand Your Day&apos;s Schedule
                  </h4>
                  <p className="mt-0.5 text-[12px] text-[#666666]">
                    To help me plan your meal timings and communication.
                  </p>
                </div>

                {[
                  {
                    label: "Profession*",
                    options: ["Working", "Non-Working", "Student"],
                    val: profession,
                    set: setProfession,
                  },
                  {
                    label: "Shift*",
                    options: ["Day", "Night"],
                    val: shift,
                    set: setShift,
                  },
                  {
                    label: "Work from home*",
                    options: ["Yes", "No"],
                    val: wfh,
                    set: setWfh,
                  },
                ].map((group) => (
                  <div key={group.label}>
                    <label className="text-[11px] font-medium text-[#0a0a0a]">
                      {group.label}
                    </label>
                    <div className="mt-1.5 flex flex-wrap gap-2">
                      {group.options.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => group.set(opt)}
                          className={`cursor-pointer rounded-lg border px-3 py-1.5 text-[12px] transition-colors ${
                            group.val === opt
                              ? "border-[#7c3aed] bg-[#f3efff] font-medium text-[#7c3aed]"
                              : "border-black/15 text-[#666666]"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}

                <div>
                  <label className="text-[11px] font-medium text-[#0a0a0a]">
                    Best time to call you*
                  </label>
                  <select
                    value={callTime}
                    onChange={(e) => setCallTime(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-black/15 bg-white px-3 py-2 text-[12px] text-[#0a0a0a]"
                  >
                    <option>Morning (10 AM - 12 PM)</option>
                    <option>Afternoon (2 PM - 4 PM)</option>
                    <option>Evening (5 PM - 7 PM)</option>
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep(5)}
                className="mt-4 w-full cursor-pointer rounded-full bg-[#7c3aed] py-3 text-[12px] font-semibold text-white transition-opacity hover:opacity-95"
              >
                Next
              </button>
            </div>
          )}

          {/* SCREEN 6: LIFESTYLE */}
          {step === 5 && (
            <div className="flex flex-1 flex-col justify-between p-5">
              <div className="space-y-3">
                <div>
                  <h4 className="text-[18px] font-semibold leading-snug text-[#0a0a0a]">
                    Help Me Understand Your Lifestyle
                  </h4>
                  <p className="mt-0.5 text-[12px] text-[#666666]">
                    To plan the right nutritional and calorie requirements.
                  </p>
                </div>

                {[
                  {
                    label: "Sound sleep per night?*",
                    options: ["Less Than 6 Hours", "6 To 7 Hours", "More Than 7 Hours"],
                    val: sleep,
                    set: setSleep,
                  },
                  {
                    label: "Water intake per day?*",
                    options: ["Less Than 2 Litres", "2 To 3 Litres", "More Than 3 Litres"],
                    val: water,
                    set: setWater,
                  },
                  {
                    label: "Tea / coffee per day?*",
                    options: ["Zero", "1 To 2 Cups", "3 Or More Cups"],
                    val: teaCoffee,
                    set: setTeaCoffee,
                  },
                  {
                    label: "Outside or junk food?*",
                    options: [
                      "Frequently (More Than 3 Times Per Week)",
                      "Sometimes (2 To 3 Times Per Week)",
                      "Rarely (Once Or Less Per Week)",
                    ],
                    val: junkFood,
                    set: setJunkFood,
                  },
                ].map((group) => (
                  <div key={group.label}>
                    <label className="text-[11px] font-medium text-[#0a0a0a]">
                      {group.label}
                    </label>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {group.options.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => group.set(opt)}
                          className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] transition-colors ${
                            group.val === opt
                              ? "border-[#7c3aed] bg-[#f3efff] font-medium text-[#7c3aed]"
                              : "border-black/15 text-[#666666]"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setStep(6)}
                className="mt-4 w-full cursor-pointer rounded-full bg-[#7c3aed] py-3 text-[12px] font-semibold text-white transition-opacity hover:opacity-95"
              >
                Next
              </button>
            </div>
          )}

          {/* SCREEN 7: COOKING PREFERENCE */}
          {step === 6 && (
            <div className="flex flex-1 flex-col justify-between p-5">
              <div className="space-y-3">
                <div>
                  <h4 className="text-[18px] font-semibold leading-snug text-[#0a0a0a]">
                    Let&apos;s Understand Your Cooking Preference
                  </h4>
                  <p className="mt-0.5 text-[12px] text-[#666666]">
                    To tailor an easy-to-follow meal plan.
                  </p>
                </div>

                {[
                  {
                    label: "Who do you stay with?*",
                    options: ["Joint Family", "Nuclear Family", "Alone", "Hostel"],
                    val: stayWith,
                    set: setStayWith,
                  },
                  {
                    label: "Who cooks the food?*",
                    options: ["Self", "Family Member", "Cook"],
                    val: cooks,
                    set: setCooks,
                  },
                  {
                    label: "Food preference?*",
                    options: ["Vegetarian", "Non Vegetarian", "Eggetarian"],
                    val: foodPref,
                    set: setFoodPref,
                  },
                ].map((group) => (
                  <div key={group.label}>
                    <label className="text-[11px] font-medium text-[#0a0a0a]">
                      {group.label}
                    </label>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {group.options.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => group.set(opt)}
                          className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] transition-colors ${
                            group.val === opt
                              ? "border-[#7c3aed] bg-[#f3efff] font-medium text-[#7c3aed]"
                              : "border-black/15 text-[#666666]"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] font-medium text-[#0a0a0a]">
                      Food likes
                    </label>
                    <input
                      value={likes}
                      onChange={(e) => setLikes(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-black/15 px-2.5 py-1.5 text-[11px] outline-none focus:border-[#7c3aed]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-medium text-[#0a0a0a]">
                      Food dislikes
                    </label>
                    <input
                      value={dislikes}
                      onChange={(e) => setDislikes(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-black/15 px-2.5 py-1.5 text-[11px] outline-none focus:border-[#7c3aed]"
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep(7)}
                className="mt-4 w-full cursor-pointer rounded-full bg-[#7c3aed] py-3 text-[12px] font-semibold text-white transition-opacity hover:opacity-95"
              >
                Next
              </button>
            </div>
          )}

          {/* SCREEN 8: PREGNANCY HISTORY */}
          {step === 7 && (
            <div className="flex flex-1 flex-col justify-between p-5">
              <div className="space-y-4">
                <div>
                  <h4 className="text-[18px] font-semibold leading-snug text-[#0a0a0a]">
                    Few Questions On Pregnancy History
                  </h4>
                  <p className="mt-0.5 text-[12px] text-[#666666]">
                    To understand your medical history and tweak food options.
                  </p>
                </div>

                <div>
                  <label className="text-[11px] font-medium text-[#0a0a0a]">
                    Is this your first pregnancy?*
                  </label>
                  <div className="mt-1.5 flex gap-2">
                    {["Yes", "No"].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setFirstPreg(opt)}
                        className={`cursor-pointer rounded-lg border px-4 py-1.5 text-[12px] transition-colors ${
                          firstPreg === opt
                            ? "border-[#7c3aed] bg-[#f3efff] font-medium text-[#7c3aed]"
                            : "border-black/15 text-[#666666]"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-medium text-[#0a0a0a]">
                    Conditions faced in last pregnancy
                  </label>
                  <div className="mt-1.5 space-y-1.5">
                    {[
                      "Gestational Diabetes",
                      "Thyroid",
                      "Hypertension",
                      "Hypotension",
                    ].map((cond) => {
                      const checked = conditions.includes(cond);
                      return (
                        <button
                          key={cond}
                          type="button"
                          onClick={() => toggleCondition(cond)}
                          className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-[12px] transition-colors ${
                            checked
                              ? "border-[#7c3aed] bg-[#f3efff] text-[#0a0a0a]"
                              : "border-black/15 text-[#666666]"
                          }`}
                        >
                          <span>{cond}</span>
                          <span
                            className={`flex h-4 w-4 items-center justify-center rounded ${
                              checked
                                ? "bg-[#7c3aed] text-white"
                                : "border border-black/20"
                            }`}
                          >
                            {checked && <Check className="h-3 w-3" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep(8)}
                className="mt-4 w-full cursor-pointer rounded-full bg-[#7c3aed] py-3 text-[12px] font-semibold text-white transition-opacity hover:opacity-95"
              >
                Next
              </button>
            </div>
          )}

          {/* SCREEN 9: PRENATAL YOGA */}
          {step === 8 && (
            <div className="flex flex-1 flex-col justify-between p-5">
              <div className="space-y-2.5">
                <div>
                  <h4 className="text-[18px] font-semibold leading-snug text-[#0a0a0a]">
                    One Last Step
                  </h4>
                  <p className="mt-0.5 text-[12px] text-[#666666]">
                    Ready to attend prenatal yoga class?*
                  </p>
                </div>

                {[
                  {
                    title: "Not Permitted By My Doctor Yet",
                    desc: "In cases of LLP, Placenta Previa or other complications",
                  },
                  {
                    title: "Waiting For Doctor's Confirmation",
                    desc: "I will ask my doctor once to confirm if I can",
                  },
                  {
                    title: "Yes, Doctor Instructed For Yoga Classes",
                    desc: "Confirmed with doctor that I can do yoga",
                  },
                  {
                    title: "I Am Not Interested In Yoga Classes",
                    desc: "Doing workout somewhere else or short on time",
                  },
                ].map((opt) => (
                  <button
                    key={opt.title}
                    type="button"
                    onClick={() => setYogaReady(opt.title)}
                    className={`w-full cursor-pointer rounded-xl border p-3 text-left transition-colors ${
                      yogaReady === opt.title
                        ? "border-[#7c3aed] bg-[#f3efff]"
                        : "border-black/10 bg-white"
                    }`}
                  >
                    <p className="text-[12px] font-semibold text-[#0a0a0a]">
                      {opt.title}
                    </p>
                    <p className="mt-0.5 text-[10px] text-[#666666]">
                      {opt.desc}
                    </p>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setStep(9)}
                className="mt-4 w-full cursor-pointer rounded-full bg-[#7c3aed] py-3 text-[12px] font-semibold text-white transition-opacity hover:opacity-95"
              >
                Next
              </button>
            </div>
          )}

          {/* SCREEN 10: FITNESS CLASS TIMINGS */}
          {step === 9 && (
            <div className="flex flex-1 flex-col justify-between p-5">
              <div className="space-y-2.5">
                <div>
                  <h4 className="text-[18px] font-semibold leading-snug text-[#0a0a0a]">
                    One Last Step
                  </h4>
                  <p className="mt-0.5 text-[12px] text-[#666666]">
                    Choose the fitness class timings*
                  </p>
                </div>

                {[
                  { time: "7:30 - 8:30 AM", days: "Monday, Tuesday, Thursday, Friday" },
                  { time: "10:00 - 11:00 AM", days: "Monday, Wednesday, Friday" },
                  { time: "5:00 - 6:00 PM", days: "Tuesday, Thursday, Saturday" },
                  { time: "6:30 - 7:30 PM", days: "Monday, Wednesday, Friday" },
                ].map((batch, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setFitnessSlot(idx)}
                    className={`w-full cursor-pointer rounded-xl border p-3.5 text-left transition-colors ${
                      fitnessSlot === idx
                        ? "border-[#7c3aed] bg-[#f3efff]"
                        : "border-black/10 bg-white"
                    }`}
                  >
                    <p className="text-[12px] font-semibold text-[#0a0a0a]">
                      {batch.time}
                    </p>
                    <p className="mt-0.5 text-[10px] text-[#666666]">
                      {batch.days}
                    </p>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setStep(10)}
                className="mt-4 w-full cursor-pointer rounded-full bg-[#7c3aed] py-3 text-[12px] font-semibold text-white transition-opacity hover:opacity-95"
              >
                Submit
              </button>
            </div>
          )}

          {/* SCREEN 11: THANK YOU (Clean, no CRM box) */}
          {step === 10 && (
            <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <Sparkles className="h-7 w-7" />
              </div>
              <h4 className="text-[24px] font-semibold text-[#0a0a0a]">
                Thank You!
              </h4>
              <p className="mt-1.5 text-[14px] text-[#666666]">
                Let&apos;s talk soon! 😃
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
