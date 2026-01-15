import React, { useState } from 'react';
import { Range } from 'react-range';
import './index.scss';

export const Ranges = () => {
  const [values, setValues] = useState([2000, 7000]);
  const MIN = 0;
  const MAX = 10000;

  return (
    <div className="product-filter-range">
      <div className="product-filter-range-slider">
        <Range
          step={100}
          min={MIN}
          max={MAX}
          values={values}
          onChange={(values) => setValues(values)}
          renderTrack={({ props, children }) => (
            <div
              {...props}
              style={{
                ...props.style,
                height: '8px',
                width: '100%',
                backgroundColor: '#ddd',
                borderRadius: '4px',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  height: '100%',
                  backgroundColor: 'var(--main-color-app, #007bff)',
                  borderRadius: '4px',
                  left: `${(values[0] / MAX) * 100}%`,
                  width: `${((values[1] - values[0]) / MAX) * 100}%`,
                }}
              />
              {children}
            </div>
          )}
          renderThumb={({ props }) => (
            <div
              {...props}
              style={{
                ...props.style,
                height: '28px',
                width: '28px',
                borderRadius: '50%',
                backgroundColor: '#fff',
                border: '4px solid var(--main-color-app, #007bff)',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            />
          )}
        />
      </div>
      <div className="product-filter-range-values">
        <p className="product-filter-range-values__price">Price:</p>
        <span className="product-filter-range-values__min">{values[0]} ₽</span>
        -
        <span className="product-filter-range-values__max">{values[1]} ₽</span>
      </div>
    </div>
  );
};
