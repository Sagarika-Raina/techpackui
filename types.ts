
export interface BillOfMaterialItem {
  id: string;
  name: string;
  description: string;
  quantity: string;
  type: 'Fabric' | 'Trim' | 'Hardware' | 'Labeling' | string;
  placement: string;
  weight: string;
  artwork: boolean;
}

export interface SizeMeasurement {
  id: string;
  pointOfMeasure: string;
  s: string;
  m: string;
  l: string;
  xl: string;
  tolerance: string;
}

export interface ConstructionDetail {
  id: string;
  detail: string;
  stitchType: string;
  spi: string; // Stitches Per Inch
}

export interface Colorway {
  id: string;
  name: string;
  pantone: string;
}

export interface TechPack {
  styleName: string;
  styleNumber: string;
  season: string;
  designer: string;
  description: string;
  billOfMaterials: BillOfMaterialItem[];
  sizeChart: SizeMeasurement[];
  constructionDetails: ConstructionDetail[];
  colorways: Colorway[];
}
