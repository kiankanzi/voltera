"use client";

import { Slider } from "radix-ui";
import { useState } from "react";

import { calculator, pricing } from "@/content/site";
import { estimateCharge } from "@/lib/charge";

const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

/** What a stop costs: pick a car and a charger, then drag the battery. */
export function ChargeCalculator() {
  const [[from, to], setLevels] = useState<number[]>([20, 80]);
  const [batteryKwh, setBatteryKwh] = useState<number>(60);
  const [chargerKw, setChargerKw] = useState<number>(150);
  const { kwh, minutes } = estimateCharge({ from, to, batteryKwh, chargerKw });
  const { battery, charger } = calculator;

  return (
    <div>
      <div className="grid gap-x-10 gap-y-5 md:grid-cols-[1.35fr_1fr]">
        <Choice
          name="battery"
          label={`${battery.label}, ${battery.unit}`}
          options={battery.options.map((size) => ({
            value: size,
            label: String(size),
          }))}
          value={batteryKwh}
          onChange={setBatteryKwh}
        />
        <Choice
          name="charger"
          label={charger.label}
          options={charger.options.map(({ label, kw }) => ({
            value: kw,
            label: `${label} ${kw} kW`,
          }))}
          value={chargerKw}
          onChange={setChargerKw}
        />
      </div>

      <div
        aria-hidden="true"
        className="mt-8 mb-3 flex justify-between tracking-tight lg:mt-10"
      >
        <Level label={calculator.from} value={from} />
        <Level label={calculator.to} value={to} />
      </div>
      <Slider.Root
        value={[from, to]}
        onValueChange={setLevels}
        step={5}
        minStepsBetweenThumbs={2}
        className="battery mr-3"
      >
        <Slider.Track className="battery-inside">
          <span className="battery-had" style={{ width: `${from}%` }} />
          <Slider.Range className="battery-added" />
        </Slider.Track>
        {[calculator.from, calculator.to].map((label, index) => (
          <Slider.Thumb
            key={label}
            aria-label={label}
            aria-valuetext={`${[from, to][index]}%`}
            className="battery-handle"
          />
        ))}
      </Slider.Root>

      <output className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-[1.35fr_0.5fr_0.5fr] md:items-end lg:mt-9">
        <Result label={calculator.cost} large>
          {dollars.format(kwh * pricing.rate)}
        </Result>
        <Result label={calculator.energy}>{Number(kwh.toFixed(1))} kWh</Result>
        <Result label={calculator.time}>{formatMinutes(minutes)}</Result>
      </output>
      <p className="mt-4 text-[0.9375rem] leading-5.5 tracking-tight text-black/70">
        {calculator.note}
      </p>
    </div>
  );
}

function formatMinutes(minutes: number) {
  const rounded = Math.round(minutes);
  if (rounded < 60) return `${rounded} min`;
  return `${Math.floor(rounded / 60)} h ${rounded % 60} min`;
}

function Choice({
  name,
  label,
  options,
  value,
  onChange,
}: {
  name: string;
  label: string;
  options: { value: number; label: string }[];
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-[0.9375rem] leading-5 tracking-tight text-black/70">
        {label}
      </legend>
      <div className="flex rounded-full bg-white p-1">
        {options.map((option) => (
          <label
            key={option.value}
            className="grid h-11 grow cursor-pointer place-items-center rounded-full px-3 text-base font-medium tracking-tight whitespace-nowrap tabular-nums transition-colors duration-200 has-checked:bg-black has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-black"
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Level({ label, value }: { label: string; value: number }) {
  return (
    <span className="flex items-baseline gap-2 last:flex-row-reverse">
      <span className="text-[1.75rem] leading-8 font-medium tracking-[-0.035em] tabular-nums md:text-[2.25rem]">
        {value}%
      </span>
      <span className="text-[0.9375rem] text-black/70">{label}</span>
    </span>
  );
}

function Result({
  label,
  large = false,
  children,
}: {
  label: string;
  large?: boolean;
  children: React.ReactNode;
}) {
  return (
    <span className={large ? "max-md:col-span-2" : undefined}>
      <span className="block text-[0.9375rem] leading-5 tracking-tight text-black/70">
        {label}
      </span>
      <span
        className={
          large
            ? "mt-1 block text-[4rem] leading-none font-medium tracking-[-0.045em] tabular-nums md:text-[5.5rem]"
            : "mt-1 block text-[1.75rem] leading-9 font-medium tracking-[-0.035em] whitespace-nowrap tabular-nums"
        }
      >
        {children}
      </span>
    </span>
  );
}
