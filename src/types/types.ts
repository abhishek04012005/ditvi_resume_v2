
export interface ResumeType {
  id: string | number;
  modelNumber: string;
  modelName: string;
  title: string;
  description: string;
  image: string;
  studentImage?: string;
  hindiImage?: string;
  hindiStudentImage?: string;
  originalPrice: number;
  discountedPrice: number;
  discount: number;
  language?: string;
  type?: string;
  category: string;
}
