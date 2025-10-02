import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { resumeSeoData } from '@/data/seo';
import ResumeTemplate from '../../../../component/resumetemplate/ResumeTemplate';

interface Props {
  params: {
    category: string;
    type: string;
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const seoKey = Object.keys(resumeSeoData).find(key => 
    resumeSeoData[key].path === `/resume/${params.category}/${params.type}`
  );
  
  if (!seoKey) return { title: 'Resume Template Not Found' };
  
  const seoData = resumeSeoData[seoKey];
  
  return {
    title: seoData.title,
    description: seoData.description,
    keywords: seoData.keywords,
    openGraph: {
      title: seoData.title,
      description: seoData.description,
      images: [{ url: seoData.ogImage }],
    },
  };
}

export async function generateStaticParams() {
  return Object.values(resumeSeoData).map(data => {
    const [_, category, type] = data.path.split('/');
    return { category, type };
  });
}

export default function ResumePage({ params }: Props) {
  const seoKey = Object.keys(resumeSeoData).find(key => 
    resumeSeoData[key].path === `/resume/${params.category}/${params.type}`
  );

  if (!seoKey) notFound();

  return <ResumeTemplate seoData={resumeSeoData[seoKey]} />;
}