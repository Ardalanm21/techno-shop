"use client";
import React, { useState } from "react";
import styles from "../../../app/style/PriceRangeSlider.module.css";

function PriceRangeSlider() {
  const minLimit = 200;
  const maxLimit = 800;
  const [minVal, setMinVal] = useState(200);
  const [maxVal, setMaxVal] = useState(800);
  const minPercent = ((minVal - minLimit) / (maxLimit - minLimit)) * 100;
  const maxPercent = ((maxVal - minLimit) / (maxLimit - minLimit)) * 100;

  return (
    <>
      <div className={styles.sliderContainer}>
        <div
          className={styles.rangeLine}
          style={{
            right: `${minPercent}%`,
            width: `${maxPercent - minPercent}%`,
          }}
        ></div>

        <input
          type="range"
          min={minLimit}
          max={maxLimit}
          value={minVal}
          onChange={(e) =>
            setMinVal(Math.min(Number(e.target.value), maxVal - 1))
          }
          className={styles.range}
        />
        <input
          type="range"
          min={minLimit}
          max={maxLimit}
          value={maxVal}
          onChange={(e) =>
            setMaxVal(Math.max(Number(e.target.value), minVal + 1))
          }
          className={styles.range}
        />
      </div>
      <div className={styles.labels}>
        <div className="flex flex-col">
          <input
           onChange={(e) =>
            setMinVal(Math.min(Number(e.target.value), maxVal - 1))
          }
            className="w-20 outline-none"
            id="min-val"
            value={minVal}
            type="text"
          />
          <label htmlFor="min-val" className="text-xs text-secondary font-light">حداقل‌قیمت</label>
        </div>
        <div className="flex flex-col">
          <input
          onChange={(e) =>
            setMaxVal(Math.max(Number(e.target.value), minVal + 1))
          }
            className="w-20 outline-none"
            id="min-val"
            value={maxVal}
            type="text"
          />
          <label htmlFor="max-val" className="text-xs text-secondary font-light">حداکثر‌قیمت</label>
        </div>
      
      </div>
    </>
  );
}

export default PriceRangeSlider;
