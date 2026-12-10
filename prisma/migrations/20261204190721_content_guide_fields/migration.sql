-- AlterTable
ALTER TABLE "branches" ADD COLUMN     "established_year" INTEGER,
ADD COLUMN     "is_headquarters" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "tagline" VARCHAR(160);

-- AlterTable
ALTER TABLE "events" ADD COLUMN     "speakers" TEXT,
ADD COLUMN     "theme" VARCHAR(200),
ADD COLUMN     "theme_fr" VARCHAR(200),
ADD COLUMN     "title_fr" VARCHAR(200);
