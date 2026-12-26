"use client";

import { Slider } from "radix-ui";
import { Fragment, useState, type ReactNode } from "react";

import type { Car } from "@/content/cars";
import type { Content } from "@/content/types";
import { estimateCharge } from "@/lib/charge";
import { fill, formatNumber } from "@/lib/format";
import { motorwayKm } from "@/lib/trip";
import { useCar } from "@/lib/use-car";

/** How long a stop takes: pick a car and a charger, then drag the battery. */
export function ChargeCalculator({
  cars,
  text,
  units,
  locale,
  dir,
  children,
}: {
  cars: (Omit<Car, "name"> & { name: string })[];
  text: Content["calculator"];
  units: Content["units"];
  locale: Content["locale"];
  dir: Content["dir"];
  /** What to do with the answer. */
  children: ReactNode;
}) {
  const [carId, setCarId] = useCar();
  const [[from, to], setLevels] = useState<number[]>([20, 80]);
  const [chargerKw, setChargerKw] = useState<number>(60);

  const car = cars.find(({ id }) => id === carId)!;
  const { kwh, minutes } = estimateCharge({
    from,
    to,
    batteryKwh: car.kwh,
    chargerKw,
  });
  const number = (value: number, options?: Intl.NumberFormatOptions) =>
    formatNumber(value, locale, options);
  const percent = (value: number) => fill(units.percent, number(value));

  const time = Math.round(minutes);
  const hours = Math.floor(time / 60);
  const reach = Math.round(motorwayKm(car, to - from) / 5) * 5;

  return (
    <div>
      <div className="grid gap-x-10 gap-y-7 xl:grid-cols-[3fr_2fr]">
        <Choice
          name="car"
          label={text.car}
          options={cars.map(({ id, name }) => ({ value: id, label: name }))}
          value={carId}
          onChange={setCarId}
        >
          {fill(text.battery, fill(units.kwh, number(car.kwh)))}
          {locale === "fa" ? "، " : ", "}
          {fill(text.range, fill(units.km, number(car.km)))}
        </Choice>
        <Choice
          name="charger"
          label={text.charger}
          options={text.chargers.map(({ label, kw }) => ({
            value: kw,
            label: `${label} ${fill(units.kw, number(kw))}`,
          }))}
          value={chargerKw}
          onChange={setChargerKw}
        />
      </div>

      <div
        aria-hidden="true"
        className="mt-9 mb-3 flex justify-between tracking-tight lg:mt-12"
      >
        <Level label={text.from}>{percent(from)}</Level>
        <Level label={text.to}>{percent(to)}</Level>
      </div>
      <Slider.Root
        value={[from, to]}
        onValueChange={setLevels}
        step={5}
        minStepsBetweenThumbs={2}
        dir={dir}
        className="battery me-3"
      >
        <Slider.Track className="battery-inside">
          <span className="battery-had" style={{ width: `${from}%` }} />
          <Slider.Range className="battery-added" />
        </Slider.Track>
        {[text.from, text.to].map((label, index) => (
          <Slider.Thumb
            key={label}
            aria-label={label}
            aria-valuetext={percent([from, to][index])}
            className="battery-handle"
          />
        ))}
      </Slider.Root>

      <div className="mt-7 flex flex-wrap items-end justify-between gap-x-10 gap-y-8 lg:mt-10">
        <output className="flex flex-wrap items-end gap-x-10 gap-y-5 lg:gap-x-16">
          <Result label={text.time} large>
            {hours > 0 ? (
              <Figures
                text={units.hoursAndMinutes}
                values={[number(hours), number(time % 60)]}
              />
            ) : (
              <Figures text={units.minutes} values={[number(time)]} />
            )}
          </Result>
          <Result label={text.energy}>
            {fill(units.kwh, number(kwh, { maximumFractionDigits: 1 }))}
          </Result>
          <Result label={text.reach}>
            {fill(text.about, fill(units.km, number(reach)))}
          </Result>
        </output>
        {children}
      </div>
      <p className="mt-6 text-[0.9375rem] leading-5.5 tracking-tight text-black/70">
        {text.note}
      </p>
    </div>
  );
}

function Choice<Value extends string | number>({
  name,
  label,
  options,
  value,
  onChange,
  children,
}: {
  name: string;
  label: string;
  options: { value: Value; label: string }[];
  value: Value;
  onChange: (value: Value) => void;
  /** More about what is chosen. */
  children?: ReactNode;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2.5 text-[0.9375rem] leading-5 tracking-tight text-black/70">
        {label}
      </legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => (
          <label
            key={option.value}
            className="grid h-11 cursor-pointer place-items-center rounded-full bg-white px-4 text-base font-medium tracking-tight whitespace-nowrap tabular-nums transition-colors duration-200 hover:bg-white/60 has-checked:bg-black has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-black"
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
      {children && (
        <p className="mt-3 text-[0.9375rem] leading-5.5 tracking-tight text-black/70">
          {children}
        </p>
      )}
    </fieldset>
  );
}

function Level({ label, children }: { label: string; children: ReactNode }) {
  return (
    <span className="flex items-baseline gap-2 last:flex-row-reverse">
      <span className="text-[1.75rem] leading-8 font-medium tracking-[-0.035em] tabular-nums md:text-[2.25rem]">
        {children}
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
  children: ReactNode;
}) {
  return (
    <span className={large ? "max-md:w-full" : undefined}>
      <span className="block text-[0.9375rem] leading-5 tracking-tight text-black/70">
        {label}
      </span>
      <span
        className={
          large
            ? "mt-1 block text-[4rem] leading-none font-medium tracking-[-0.045em] whitespace-nowrap tabular-nums md:text-[4.375rem] lg:text-[5rem] fa:max-md:text-[min(4rem,16vw)]"
            : "mt-1 block text-[1.75rem] leading-9 font-medium tracking-[-0.035em] whitespace-nowrap tabular-nums fa:text-[1.375rem]"
        }
      >
        {children}
      </span>
    </span>
  );
}

/** A text such as `{} h {} min`, with large numbers and small units. */
function Figures({ text, values }: { text: string; values: string[] }) {
  return text.split("{}").map((unit, index) => (
    <Fragment key={index}>
      {unit && (
        <span className="ms-[0.12em] text-[0.34em] tracking-[-0.03em]">
          {unit}
        </span>
      )}
      {values[index]}
    </Fragment>
  ));
}
