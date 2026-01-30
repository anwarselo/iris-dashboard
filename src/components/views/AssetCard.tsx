import { Card, CardHeader, Metric } from "../shared";
import { formatCurrency } from "../../lib/utils";

interface AssetCardProps {
  asset?: {
    assetId: string;
    machineName: string;
    location: string;
    manufacturer: string;
    commissioned: string;
    originalCost: number;
    currentBookValue: number;
    revenueAttribution: number;
    imageUrl?: string;
  };
}

// Default asset data for the SMS 3000 press
const defaultAsset = {
  assetId: "ABM-PP-001",
  machineName: "SMS 3000-ton Horizontal Aluminum Extrusion Press",
  location: "Atlas Broadfield Manufacturing, Jebel Ali",
  manufacturer: "SMS Group GmbH, Germany",
  commissioned: "March 2017",
  originalCost: 28500000,
  currentBookValue: 15700000,
  revenueAttribution: 58,
  imageUrl: "/images/The_machine__2k_202601300039.jpeg",
};

export function AssetCard({ asset = defaultAsset }: AssetCardProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Asset Profile</h2>
          <p className="text-slate-400 mt-1">{asset.assetId}</p>
        </div>
        <span className="px-3 py-1 bg-blue-500/20 text-blue-400 text-sm font-medium rounded-full">
          Critical Asset
        </span>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-3 gap-6">
        {/* Machine Image */}
        <Card className="col-span-1">
          <div className="aspect-video bg-slate-800 rounded-lg overflow-hidden">
            {asset.imageUrl ? (
              <img
                src={asset.imageUrl}
                alt={asset.machineName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <svg
                  className="w-16 h-16 text-slate-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                  />
                </svg>
              </div>
            )}
          </div>
        </Card>

        {/* Machine Details */}
        <Card className="col-span-2">
          <CardHeader>Machine Specifications</CardHeader>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">
                {asset.machineName}
              </h3>
              <p className="text-slate-400">{asset.location}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-slate-800/50 rounded-lg">
                <span className="text-sm text-slate-400">Manufacturer</span>
                <p className="text-white font-medium mt-1">{asset.manufacturer}</p>
              </div>
              <div className="p-3 bg-slate-800/50 rounded-lg">
                <span className="text-sm text-slate-400">Commissioned</span>
                <p className="text-white font-medium mt-1">{asset.commissioned}</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Financial Information */}
      <div className="grid grid-cols-3 gap-6">
        <Card>
          <Metric
            value={formatCurrency(asset.originalCost)}
            label="Original Cost"
            size="md"
          />
        </Card>
        <Card>
          <Metric
            value={formatCurrency(asset.currentBookValue)}
            label="Current Book Value"
            size="md"
            color="blue"
          />
        </Card>
        <Card glow="amber">
          <Metric
            value={`${asset.revenueAttribution}%`}
            label="Revenue Attribution"
            size="md"
            color="amber"
          />
          <p className="text-sm text-slate-500 mt-2">of total subsidiary revenue</p>
        </Card>
      </div>
    </div>
  );
}
