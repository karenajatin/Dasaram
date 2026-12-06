import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Loader2, Trash2, Upload, X } from 'lucide-react';
import {
  COLLECTION_PIECES,
  CollectionCategory,
  CollectionPiece,
} from '../data/dasaramData';
import { GarmentArchitecturalSvg } from './ArchitecturalSvg';
import { OrnamentalGoldFrame } from './OrnamentalGoldFrame';
import { useLanguage } from '../i18n/LanguageContext';

interface CollectionsSectionProps {
  uploadedPieces: CollectionPiece[];
  onAddUploadedPieces: (pieces: CollectionPiece[]) => void;
  onClearUploadedPieces: () => void;
  onSelectPiece: (piece: CollectionPiece) => void;
}

interface QueuedOutfitPhoto {
  id: string;
  fileName: string;
  originalDataUrl: string;
  analysisBase64: string;
  analysisMimeType: string;
}

const CATEGORIES: CollectionCategory[] = ['All', 'Outerwear', 'Tailoring', 'Evening', 'Objects'];

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') resolve(reader.result);
      else reject(new Error(`Unable to read ${file.name}`));
    };
    reader.onerror = () => reject(new Error(`Failed to read ${file.name}`));
    reader.readAsDataURL(file);
  });
}

function createAnalysisThumbnail(dataUrl: string): Promise<{ base64: string; mimeType: string }> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 640;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        const [, raw] = dataUrl.split(',');
        resolve({ base64: raw || '', mimeType: 'image/jpeg' });
        return;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const compactUrl = canvas.toDataURL('image/jpeg', 0.78);
      const [, base64] = compactUrl.split(',');
      resolve({ base64: base64 || '', mimeType: 'image/jpeg' });
    };
    img.onerror = () => {
      const [meta, raw] = dataUrl.split(',');
      const mimeMatch = meta?.match(/data:(.*?);base64/);
      resolve({ base64: raw || '', mimeType: mimeMatch?.[1] || 'image/jpeg' });
    };
    img.src = dataUrl;
  });
}

export const CollectionsSection: React.FC<CollectionsSectionProps> = ({
  uploadedPieces,
  onAddUploadedPieces,
  onClearUploadedPieces,
  onSelectPiece,
}) => {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<CollectionCategory>('All');
  const [uploaderOpen, setUploaderOpen] = useState(false);
  const [queuedPhotos, setQueuedPhotos] = useState<QueuedOutfitPhoto[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const allPieces = [...uploadedPieces, ...COLLECTION_PIECES];
  const availableCategories = CATEGORIES.filter(
    (category) => category === 'All' || allPieces.some((p) => p.category === category)
  );
  const visiblePieces =
    activeCategory === 'All'
      ? allPieces
      : allPieces.filter((p) => p.category === activeCategory);

  const ingestFiles = async (fileList: FileList | File[]) => {
    setUploadError(null);
    const files = Array.from(fileList);
    if (files.length === 0) return;

    const accepted: QueuedOutfitPhoto[] = [];
    const skipped: string[] = [];

    for (const file of files) {
      const isImage =
        file.type.startsWith('image/') ||
        /\.(jpe?g|png|webp|gif|avif|bmp)$/i.test(file.name);
      if (!isImage) {
        skipped.push(file.name);
        continue;
      }
      try {
        const originalDataUrl = await readFileAsDataUrl(file);
        const thumb = await createAnalysisThumbnail(originalDataUrl);
        accepted.push({
          id: `outfit-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          fileName: file.name,
          originalDataUrl,
          analysisBase64: thumb.base64,
          analysisMimeType: thumb.mimeType,
        });
      } catch {
        skipped.push(file.name);
      }
    }

    if (accepted.length > 0) {
      setQueuedPhotos((prev) => [...prev, ...accepted]);
    }
    if (skipped.length > 0) {
      setUploadError(
        `Skipped unsupported or unreadable file(s): ${skipped.slice(0, 3).join(', ')}. Please use JPG, PNG, or WebP photos.`
      );
    }
  };

  const handleAnalyzeAndPublish = async () => {
    if (queuedPhotos.length === 0 || isAnalyzing) return;
    setIsAnalyzing(true);
    setUploadError(null);

    try {
      const res = await fetch('/api/atelier/analyze-outfits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          images: queuedPhotos.map((q) => ({
            id: q.id,
            mimeType: q.analysisMimeType,
            data: q.analysisBase64,
          })),
        }),
      });

      const data = (await res.json()) as {
        items?: Array<{
          id: string;
          name: string;
          category: 'Outerwear' | 'Tailoring' | 'Evening' | 'Objects';
          priceInr: number;
          tagline: string;
          fabricNote: string;
          silhouetteNotes: string;
          attractivenessScore: number;
        }>;
        error?: string;
      };

      if (!res.ok || !Array.isArray(data.items)) {
        throw new Error(data.error || 'Could not analyze uploaded outfit photos.');
      }

      const photoMap = new Map(queuedPhotos.map((q) => [q.id, q]));

      const rankedPieces: CollectionPiece[] = data.items
        .map((item, idx) => {
          const source = photoMap.get(item.id);
          if (!source) return null;
          const span: CollectionPiece['span'] =
            idx === 0 ? 'wide' : idx === 1 ? 'narrow' : 'half';
          return {
            id: item.id,
            edition: `Rank #${String(idx + 1).padStart(2, '0')}`,
            name: item.name,
            category: item.category,
            price: formatInr(item.priceInr),
            tagline: item.tagline,
            span,
            fabric: item.fabricNote,
            origin: 'Dasaram Curated Archive',
            hours: 'Bespoke Finish',
            allocation: idx === 0 ? 'Signature Edition' : 'Limited Release',
            silhouetteNotes: item.silhouetteNotes,
            svgVariant: 'overcoat',
            imageUrl: source.originalDataUrl,
            rankNumber: idx + 1,
          } as CollectionPiece;
        })
        .filter((p): p is CollectionPiece => p !== null);

      onAddUploadedPieces(rankedPieces);
      setQueuedPhotos([]);
      setUploaderOpen(false);
      setActiveCategory('All');
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : 'Unable to analyze and rank outfit photos.'
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleAddDirectly = () => {
    if (queuedPhotos.length === 0 || isAnalyzing) return;
    const directPieces: CollectionPiece[] = queuedPhotos.map((q, idx) => {
      const cleanTitle = q.fileName
        .replace(/\.[^.]+$/, '')
        .replace(/[-_]+/g, ' ')
        .trim();
      const formattedName = cleanTitle
        ? cleanTitle.replace(/\b\w/g, (c) => c.toUpperCase())
        : `Dasaram Archive Piece ${idx + 1}`;
      const span: CollectionPiece['span'] =
        idx === 0 ? 'wide' : idx === 1 ? 'narrow' : 'half';
      return {
        id: q.id,
        edition: `No. ${String(idx + 1).padStart(2, '0')}`,
        name: formattedName,
        category: 'Evening',
        price: formatInr(18500 + (queuedPhotos.length - idx) * 1500),
        tagline: 'Original archive garment uploaded directly to the Dasaram collection.',
        span,
        fabric: 'Private-label tailored textile',
        origin: 'Dasaram Curated Archive',
        hours: 'Bespoke Finish',
        allocation: idx === 0 ? 'Signature Edition' : 'Limited Release',
        silhouetteNotes: 'Uploaded directly in original resolution without cropping or distortion.',
        svgVariant: 'overcoat',
        imageUrl: q.originalDataUrl,
        rankNumber: idx + 1,
      };
    });
    onAddUploadedPieces(directPieces);
    setQueuedPhotos([]);
    setUploaderOpen(false);
    setActiveCategory('All');
  };

  return (
    <section
      id="collections"
      className="luxury-section-divider py-16 sm:py-24 md:py-36 px-4 sm:px-6 md:px-12 bg-[#0a0a0a]"
    >
      <div className="max-w-[1320px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 pb-9 sm:pb-14 luxury-rule-bottom">
          <div className="max-w-xl">
            <p className="text-xs sm:text-sm text-[#c6a87c] mb-2.5 sm:mb-3">{t.collections.kicker}</p>
            <h2 className="font-serif text-[clamp(1.85rem,7vw,2.6rem)] sm:text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.1] sm:leading-[1.08] tracking-[-0.02em] text-[#edeae4] font-normal">
              {t.collections.heading}
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 w-full lg:w-auto">
            {/* Functional category filter buttons — single-row scrollable rail on mobile */}
            <div
              role="tablist"
              aria-label="Filter collection editions"
              className="luxury-segment-group flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar max-w-full"
            >
              {availableCategories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    data-active={isActive}
                    onClick={() => setActiveCategory(category)}
                    className="luxury-segment-btn px-3.5 sm:px-4 py-2 text-xs min-h-[38px]"
                  >
                    {t.collections.categories[category]}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setUploaderOpen((prev) => !prev)}
              className="btn-luxury-secondary w-full sm:w-auto px-4.5 py-2.5 min-h-[42px] text-xs text-[#e2caa0]"
            >
              <Upload className="w-3.5 h-3.5 text-[#c6a87c]" />
              <span>
                {uploaderOpen ? t.collections.closeUploader : t.collections.uploadButton}
              </span>
            </button>
          </div>
        </div>

        {/* Expandable Multi-Photo Outfit Uploader & AI Curator */}
        {uploaderOpen && (
          <div className="mt-8 sm:mt-10 luxury-panel-accent p-5 sm:p-7 md:p-9">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 luxury-rule-bottom">
              <div>
                <h3 className="font-serif text-2xl text-[#edeae4] font-normal">
                  {t.collections.uploaderTitle}
                </h3>
                <p className="mt-1 text-xs text-[#8f8a81]">
                  {t.collections.uploaderSubtitle}
                </p>
              </div>
              {uploadedPieces.length > 0 && (
                <button
                  type="button"
                  onClick={onClearUploadedPieces}
                  className="btn-luxury-ghost px-3.5 py-2 text-xs self-start sm:self-auto hover:border-[#e09f7d]/60 hover:text-[#e09f7d]"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>
                    {t.collections.clearUploaded} ({uploadedPieces.length})
                  </span>
                </button>
              )}
            </div>

            {/* Drag-and-Drop / Multi-File Zone */}
            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                if (e.dataTransfer.files?.length) {
                  void ingestFiles(e.dataTransfer.files);
                }
              }}
              className={`mt-6 rounded-[4px] border border-dashed p-8 text-center transition-all duration-200 cursor-pointer ${
                isDragging
                  ? 'border-[#c6a87c] bg-[#161411] shadow-[0_0_24px_-10px_rgba(198,168,124,0.3)]'
                  : 'border-[#edeae4]/16 bg-[#0a0a0c] hover:border-[#c6a87c]/50 hover:bg-[#0e0d0c]'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => {
                  if (e.target.files?.length) {
                    void ingestFiles(e.target.files);
                  }
                  e.target.value = '';
                }}
                className="sr-only"
              />
              <p className="font-serif text-xl text-[#edeae4]">
                {t.collections.dropTitle}
              </p>
              <p className="mt-2 text-xs text-[#8f8a81]">
                {t.collections.dropSubtitle}
              </p>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  fileInputRef.current?.click();
                }}
                className="btn-luxury-secondary mt-5 px-6 py-2.5 text-xs"
              >
                {t.collections.selectFromDevice}
              </button>
            </div>

            {queuedPhotos.length > 0 && (
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs text-[#9a968e] mb-3">
                  <span className="tabular-nums">
                    {queuedPhotos.length} {t.collections.photosQueued}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQueuedPhotos([])}
                    className="btn-luxury-link text-xs"
                  >
                    {t.collections.removeAll}
                  </button>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-8 gap-3">
                  {queuedPhotos.map((item) => (
                    <div
                      key={item.id}
                      className="relative aspect-[3/4] rounded-[3px] bg-[#0a0a0c] border border-[#edeae4]/10 overflow-hidden group"
                    >
                      <img
                        src={item.originalDataUrl}
                        alt={item.fileName}
                        className="w-full h-full object-contain"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setQueuedPhotos((prev) => prev.filter((q) => q.id !== item.id))
                        }
                        aria-label={`Remove ${item.fileName}`}
                        className="btn-luxury-icon absolute top-1 right-1 p-1"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    disabled={isAnalyzing}
                    onClick={handleAddDirectly}
                    className="btn-luxury-secondary px-5 py-3 text-xs"
                  >
                    {t.collections.addDirectly}
                  </button>
                  <button
                    type="button"
                    disabled={isAnalyzing}
                    onClick={handleAnalyzeAndPublish}
                    className="btn-luxury-primary px-7 py-3 text-sm"
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>
                          {t.collections.analyzingPrefix} ({queuedPhotos.length})...
                        </span>
                      </>
                    ) : (
                      <span>{t.collections.analyzeAndAdd}</span>
                    )}
                  </button>
                </div>
              </div>
            )}

            {uploadError && (
              <p role="alert" className="mt-4 text-xs text-[#e09f7d]">
                {uploadError}
              </p>
            )}
          </div>
        )}

        {/* Asymmetric 12-column architectural grid */}
        <div className="mt-9 sm:mt-14 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
          {visiblePieces.map((piece, index) => {
            const colClass =
              activeCategory !== 'All'
                ? 'md:col-span-6'
                : piece.span === 'wide'
                  ? 'md:col-span-7'
                  : piece.span === 'narrow'
                    ? 'md:col-span-5'
                    : 'md:col-span-6';

            return (
              <motion.article
                key={piece.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.5,
                  delay: (index % 2) * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => onSelectPiece(piece)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectPiece(piece);
                  }
                }}
                className={`${colClass} group luxury-card flex flex-col justify-between overflow-hidden cursor-pointer focus-visible:outline-1 focus-visible:outline-offset-3 focus-visible:outline-[#e2caa0]`}
              >
                {/* Original Outfit Photo inside Designer Gold Ornamental Frame, or Architectural Line-Art */}
                <div
                  className={`relative w-full bg-gradient-to-b from-[#0f0f11] to-[#09090a] border-b border-[#edeae4]/[0.06] flex items-center justify-center overflow-hidden ${
                    piece.imageUrl
                      ? 'aspect-[4/5] sm:aspect-auto sm:h-[440px] md:h-[490px] p-2.5 sm:p-4'
                      : 'h-60 md:h-72 p-6 sm:p-8'
                  }`}
                >
                  {piece.imageUrl ? (
                    <OrnamentalGoldFrame>
                      <img
                        src={piece.imageUrl}
                        alt={piece.name}
                        loading={index < 4 ? 'eager' : 'lazy'}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    </OrnamentalGoldFrame>
                  ) : (
                    <div className="w-full h-full max-w-[340px] transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                      <GarmentArchitecturalSvg variant={piece.svgVariant} />
                    </div>
                  )}
                </div>

                {/* Editorial Piece Metadata */}
                <div className="p-5 sm:p-7 md:p-8 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1.5 text-[11px] sm:text-xs text-[#8f8a81]">
                      <div className="flex flex-wrap items-center gap-x-1.5 sm:gap-x-2 gap-y-0.5">
                        <span className="text-[#c6a87c] tabular-nums">{piece.edition}</span>
                        <span aria-hidden="true">·</span>
                        <span>{t.collections.categories[piece.category]}</span>
                        <span aria-hidden="true" className="hidden sm:inline">·</span>
                        <span className="hidden sm:inline">{piece.allocation}</span>
                      </div>
                      <span className="text-[15px] text-[#edeae4] tabular-nums font-medium whitespace-nowrap">
                        {piece.price}
                      </span>
                    </div>

                    <h3 className="mt-3 sm:mt-4 font-serif text-[22px] sm:text-2xl md:text-[28px] leading-snug text-[#edeae4] font-normal group-hover:text-[#e2caa0] transition-colors">
                      {t.pieceTranslations[piece.id]?.name ?? piece.name}
                    </h3>

                    <p className="mt-2.5 sm:mt-3 text-[13.5px] sm:text-sm leading-[1.68] sm:leading-[1.7] text-[#9a968e] max-w-lg">
                      {t.pieceTranslations[piece.id]?.tagline ?? piece.tagline}
                    </p>
                  </div>

                  <div className="mt-5 sm:mt-7 pt-4 sm:pt-5 luxury-rule-top flex items-center justify-between text-xs tracking-[0.04em] text-[#c6a87c] group-hover:text-[#e2caa0] transition-colors">
                    <span>{t.collections.inspectDossier}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
