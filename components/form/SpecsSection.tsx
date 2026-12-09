import { UseFormRegister } from "react-hook-form";
import { ProductFormData } from "./types";

interface SpecsSectionProps {
  register: UseFormRegister<ProductFormData>;
  inputStyles: string;
  labelStyles: string;
}

export default function SpecsSection({
  register,
  inputStyles,
  labelStyles,
}: SpecsSectionProps) {
  return (
    <div>
      <h2 className="text-base font-semibold text-slate-900 pb-3 mb-6 border-b border-slate-100">
        Specifications & Details
      </h2>
      <div className="space-y-6">
        {/* Specs Textarea */}
        <div>
          <label className={labelStyles}>
            Specifications (one per line, Key: Value)
          </label>
          <textarea
            rows={4}
            className={inputStyles}
            placeholder={`Material: Aluminum\nBattery Life: 20 hours\nConnectivity: Bluetooth 5.3\nWater Resistance: IPX4`}
            {...register("specs")}
          ></textarea>
          <p className="text-slate-400 text-xs mt-1">
            Each line should be in &quot;Key: Value&quot; format. These will
            appear as a specifications table on the detail page.
          </p>
        </div>

        {/* Weight + Dimensions — single row */}
        <div>
          <label className={labelStyles}>Weight & Dimensions</label>
          <div className="grid grid-cols-4 gap-3">
            <div>
              <span className="text-xs text-slate-400 mb-1 block">
                Weight (kg)
              </span>
              <input
                type="number"
                step="0.01"
                className={inputStyles}
                placeholder="0.0"
                {...register("weight", {
                  min: { value: 0, message: "Cannot be negative" },
                })}
              />
            </div>
            <div>
              <span className="text-xs text-slate-400 mb-1 block">
                Length (cm)
              </span>
              <input
                type="number"
                step="0.1"
                className={inputStyles}
                placeholder="L"
                {...register("dimensionLength", {
                  min: { value: 0, message: "Cannot be negative" },
                })}
              />
            </div>
            <div>
              <span className="text-xs text-slate-400 mb-1 block">
                Width (cm)
              </span>
              <input
                type="number"
                step="0.1"
                className={inputStyles}
                placeholder="W"
                {...register("dimensionWidth", {
                  min: { value: 0, message: "Cannot be negative" },
                })}
              />
            </div>
            <div>
              <span className="text-xs text-slate-400 mb-1 block">
                Height (cm)
              </span>
              <input
                type="number"
                step="0.1"
                className={inputStyles}
                placeholder="H"
                {...register("dimensionHeight", {
                  min: { value: 0, message: "Cannot be negative" },
                })}
              />
            </div>
          </div>
        </div>

        {/* Warranty + Shipping — side by side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className={labelStyles}>Warranty</label>
            <input
              type="text"
              className={inputStyles}
              placeholder="e.g., 2 Year Manufacturer Warranty"
              {...register("warranty")}
            />
          </div>
          <div>
            <label className={labelStyles}>Shipping Info</label>
            <input
              type="text"
              className={inputStyles}
              placeholder="e.g., Ships in 2-3 business days"
              {...register("shippingInfo")}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
