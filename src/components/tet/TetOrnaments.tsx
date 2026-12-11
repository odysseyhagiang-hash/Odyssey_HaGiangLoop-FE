import type { CSSProperties } from 'react';

/**
 * Giao diện Tết (bật/tắt trong CRM → Settings).
 * Ảnh trang trí đặt absolute trong từng section; vị trí/kích thước nằm ở src/styles/tet.css.
 * Ảnh nằm trong public/tet/*.webp.
 */

type Orn = { src: string; className: string; style?: CSSProperties };

const tet = (name: string) => `/tet/${name}.webp`;

const PETALS: Orn = { src: tet('21'), className: 'tet-petals-overlay' };

export const TET_ORNAMENTS = {
  hero: [
    { src: tet('2'), className: 'tet-hero-peach-tr' },
    { src: tet('1'), className: 'tet-hero-lantern-l1' },
    { src: tet('1'), className: 'tet-hero-lantern-l2' },
    { src: tet('1'), className: 'tet-hero-lantern-r1' },
    { src: tet('1'), className: 'tet-hero-lantern-r2' },
    { src: tet('20'), className: 'tet-hero-cloud-r' },
    { src: tet('20'), className: 'tet-hero-cloud-c' },
    { src: tet('7'), className: 'tet-hero-peach-bl' },
    { src: tet('8'), className: 'tet-hero-wealth-br' },
  ],
  tours: [
    { src: tet('9'), className: 'tet-tours-mai-tr' },
    { src: tet('10'), className: 'tet-tours-lantern-1' },
    { src: tet('10'), className: 'tet-tours-lantern-2' },
    { src: tet('12'), className: 'tet-tours-peach-l' },
    { src: tet('11'), className: 'tet-tours-cyl-l' },
    { src: tet('11'), className: 'tet-tours-cyl-r' },
  ],
  video: [
    { src: tet('16_left'), className: 'tet-video-mai-tl' },
    { src: tet('16_right'), className: 'tet-video-peach-tr' },
    { src: tet('20'), className: 'tet-video-cloud-l' },
    { src: tet('19'), className: 'tet-video-peach-bl' },
    { src: tet('20'), className: 'tet-video-cloud-br' },
  ],
  why: [
    PETALS,
    { src: tet('20'), className: 'tet-why-cloud-tr' },
    { src: tet('20'), className: 'tet-why-cloud-bl' },
  ],
  destinations: [PETALS],
  destinationCard: [
    { src: tet('24_left'), className: 'tet-dest-garland-l' },
    { src: tet('24_center'), className: 'tet-dest-garland-c' },
    { src: tet('24_right'), className: 'tet-dest-garland-r' },
  ],
  reviews: [
    { src: tet('25_left'), className: 'tet-reviews-swag-l' },
    { src: tet('25_right'), className: 'tet-reviews-swag-r' },
  ],
  gallery: [PETALS],
  galleryGrid: [
    { src: tet('28_left'), className: 'tet-gal-corner-tl' },
    { src: tet('28_right'), className: 'tet-gal-corner-tr' },
    { src: tet('28_left'), className: 'tet-gal-corner-bl' },
    { src: tet('28_right'), className: 'tet-gal-corner-br' },
    // Medallion ở giao điểm khe cột (gap-4 = 16px) × ranh giới hàng của lưới 3 cột × 4 hàng
    ...[0, 25, 50, 75, 100].flatMap((top) =>
      [
        { left: 'calc(33.3333% - 2.67px)', top },
        { left: 'calc(66.6667% + 2.67px)', top },
      ]
        // Giữ đúng 9 điểm như bản thiết kế: hàng trên cùng chỉ có medallion ở khe phải
        .filter((p) => !(top === 0 && p.left.startsWith('calc(33')))
        .map((p) => ({
          src: tet('28_medallion'),
          className: 'tet-gal-medallion',
          style: { left: p.left, top: `${p.top}%` },
        }))
    ),
  ],
  // Dải hoa 30 gồm 3 vùng ảnh riêng, cùng một tỉ lệ (xem tet.css mục 9)
  faq: [
    { src: tet('vung_1_ben_trai'), className: 'tet-faq-garland-l' },
    { src: tet('vung_2_trung_tam'), className: 'tet-faq-garland-c' },
    { src: tet('vung_3_ben_phai'), className: 'tet-faq-garland-r' },
  ],
  footer: [
    { src: tet('31_left'), className: 'tet-footer-border-l' },
    { src: tet('31_right'), className: 'tet-footer-border-r' },
  ],
} satisfies Record<string, Orn[]>;

export type TetOrnamentGroup = keyof typeof TET_ORNAMENTS;

/** Ảnh trang trí: không tương tác, bị bỏ qua bởi screen reader. */
export function TetOrnaments({ group, eager = false }: { group: TetOrnamentGroup; eager?: boolean }) {
  return (
    <>
      {TET_ORNAMENTS[group].map((o: Orn, i) => (
        <img
          key={`${o.className}-${i}`}
          src={o.src}
          alt=""
          aria-hidden="true"
          draggable={false}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className={`tet-orn ${o.className}`}
          style={o.style}
        />
      ))}
    </>
  );
}

/** Wrapper cho card: thêm khung viền vàng (border-image) + ảnh góc khi bật Tết. */
export function TetCardFrame({ frame }: { frame: 'tour' | 'destination' | 'video' }) {
  const cls = frame === 'tour' ? 'tet-card-frame-13' : frame === 'destination' ? 'tet-card-frame-23' : 'tet-video-frame-18';
  return <div aria-hidden="true" className={cls} />;
}
