import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PlayCircle, Clock, FileText, Film } from 'lucide-react';

type CourseCardProps = {
  title: string;
  description: string;
  imageSrc: string;
  imageHint: string;
  metadata?: {
    lessons: number;
    duration: string;
    hasPdf: boolean;
  };
  link: string;
  isBonus?: boolean;
};

export function CourseCard({ title, description, imageSrc, imageHint, metadata, link, isBonus = false }: CourseCardProps) {
  return (
    <Link href={link} className="block group" passHref>
      <Card className="h-full flex flex-col overflow-hidden rounded-xl shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-border">
        <div className="relative aspect-[16/9]">
          <Image
            src={imageSrc}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
            data-ai-hint={imageHint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          {isBonus && (
            <Badge variant="default" className="absolute top-3 left-3 bg-primary text-primary-foreground font-bold">BÔNUS</Badge>
          )}
          <div className="absolute bottom-3 right-3 text-white/80 group-hover:text-white transition-colors group-hover:scale-110 transform-gpu">
            <PlayCircle size={40} strokeWidth={1.5}/>
          </div>
        </div>
        <div className="p-5 flex flex-col flex-grow">
          <CardTitle className="font-headline text-lg leading-tight line-clamp-2">{title}</CardTitle>
          <CardDescription className="mt-2 text-sm line-clamp-2 text-muted-foreground flex-grow">{description}</CardDescription>
        </div>
        {metadata && (
          <CardFooter className="text-muted-foreground pt-3 pb-4 px-5 border-t mt-auto">
            <div className="flex items-center gap-x-4 gap-y-1 flex-wrap">
              {metadata.lessons > 0 && (
                <span className="flex items-center gap-1.5 text-xs font-medium">
                  <Film size={14} />
                  {metadata.lessons} aulas
                </span>
              )}
              {metadata.duration && (
                <span className="flex items-center gap-1.5 text-xs font-medium">
                  <Clock size={14} />
                  {metadata.duration}
                </span>
              )}
              {metadata.hasPdf && (
                <span className="flex items-center gap-1.5 text-xs font-medium">
                  <FileText size={14} />
                  PDF incluído
                </span>
              )}
            </div>
          </CardFooter>
        )}
      </Card>
    </Link>
  );
}
