-- Seed catalogue (mirrors frontend/src/app/core/catalog.data.ts)
INSERT INTO products (id, slug, name, category, texture, origin, lengths, colors, min_order, description, image, featured, sort_order) VALUES
    (1, 'raw-temple-straight', 'Raw Temple Hair — Natural Straight', 'BULK', 'Natural Straight', 'South India temple donation', '8" – 32"', 'Natural Black (1B) to Dark Brown', '1 kg',
     'Single-donor, cuticle-aligned temple hair, cleaned without chemicals and sorted by length. The purest raw material for premium extensions.',
     '/images/hero.webp', TRUE, 10);
INSERT INTO product_highlights (product_id, position, highlight) VALUES
    (1, 0, '100% unprocessed'),
    (1, 1, 'Cuticles intact & aligned'),
    (1, 2, 'Can be bleached to 613');
INSERT INTO products (id, slug, name, category, texture, origin, lengths, colors, min_order, description, image, featured, sort_order) VALUES
    (2, 'raw-natural-wavy', 'Raw Indian — Natural Wavy', 'BULK', 'Natural Wavy', 'South India temple donation', '10" – 30"', 'Natural Black (1B)', '1 kg',
     'Soft, voluminous body wave that is entirely natural — no steaming or perming. Holds its pattern wash after wash.',
     '/images/waves.webp', TRUE, 20);
INSERT INTO product_highlights (product_id, position, highlight) VALUES
    (2, 0, 'Pattern returns after washing'),
    (2, 1, 'Low shedding'),
    (2, 2, 'Soft & light weight');
INSERT INTO products (id, slug, name, category, texture, origin, lengths, colors, min_order, description, image, featured, sort_order) VALUES
    (3, 'raw-deep-curly', 'Raw Indian — Deep Curly', 'BULK', 'Natural Curly', 'Rural Tamil Nadu & Andhra Pradesh', '10" – 26"', 'Natural Black (1B)', '500 g',
     'Rare, naturally curly hair hand-selected from individual donors. Bouncy, defined curls ideal for textured installs.',
     '/images/curls.webp', TRUE, 30);
INSERT INTO product_highlights (product_id, position, highlight) VALUES
    (3, 0, 'Naturally curly, never steamed'),
    (3, 1, 'Hand-selected donors'),
    (3, 2, 'Limited availability');
INSERT INTO products (id, slug, name, category, texture, origin, lengths, colors, min_order, description, image, featured, sort_order) VALUES
    (4, 'double-drawn-machine-weft', 'Double Drawn Machine Weft', 'WEFT', 'Straight · Wavy · Curly', 'Single-donor raw hair', '10" – 30"', 'Natural, 613 Blonde, custom shades', '10 bundles',
     'Uniform thickness from root to tip — 70% or more of the strands reach full length. Triple-stitched weft for zero shedding.',
     '/images/ocean.webp', TRUE, 40);
INSERT INTO product_highlights (product_id, position, highlight) VALUES
    (4, 0, 'Full ends root to tip'),
    (4, 1, 'Triple-stitched weft'),
    (4, 2, '100 g bundles');
INSERT INTO products (id, slug, name, category, texture, origin, lengths, colors, min_order, description, image, featured, sort_order) VALUES
    (5, 'single-drawn-machine-weft', 'Single Drawn Machine Weft', 'WEFT', 'Straight · Wavy', 'Single-donor raw hair', '10" – 32"', 'Natural Black (1B)', '10 bundles',
     'Natural taper with a mix of lengths for a soft, realistic finish. Excellent value for salons and wholesalers.',
     '/images/heritage.webp', FALSE, 50);
INSERT INTO product_highlights (product_id, position, highlight) VALUES
    (5, 0, 'Natural taper'),
    (5, 1, 'Cuticle aligned'),
    (5, 2, 'Best value per gram');
INSERT INTO products (id, slug, name, category, texture, origin, lengths, colors, min_order, description, image, featured, sort_order) VALUES
    (6, 'hand-tied-weft', 'Hand-Tied Genius Weft', 'WEFT', 'Straight · Body Wave', 'Single-donor raw hair', '14" – 26"', 'Natural, balayage & custom shades', '5 packs',
     'Ultra-thin, flexible weft that lies flat against the head. Can be cut anywhere without unravelling.',
     '/images/styling.webp', FALSE, 60);
INSERT INTO product_highlights (product_id, position, highlight) VALUES
    (6, 0, 'Cut-able, no return hair'),
    (6, 1, 'Ultra-thin & flat'),
    (6, 2, 'Salon favourite');
INSERT INTO products (id, slug, name, category, texture, origin, lengths, colors, min_order, description, image, featured, sort_order) VALUES
    (7, 'hd-lace-closure', 'HD Lace Closure 5×5', 'CLOSURE', 'Straight · Wavy · Curly', 'Raw Indian hair on Swiss HD lace', '10" – 22"', 'Natural Black (1B)', '5 pieces',
     'Invisible Swiss HD lace with pre-plucked hairline and bleached knots, hand-ventilated by our master artisans.',
     '/images/finishing.webp', FALSE, 70);
INSERT INTO product_highlights (product_id, position, highlight) VALUES
    (7, 0, 'Swiss HD lace'),
    (7, 1, 'Pre-plucked hairline'),
    (7, 2, 'Free & middle part');
INSERT INTO products (id, slug, name, category, texture, origin, lengths, colors, min_order, description, image, featured, sort_order) VALUES
    (8, 'hd-lace-frontal', 'HD Lace Frontal 13×4', 'FRONTAL', 'Straight · Wavy · Curly', 'Raw Indian hair on Swiss HD lace', '12" – 24"', 'Natural Black (1B)', '5 pieces',
     'Ear-to-ear frontal for a seamless hairline and versatile parting. Medium density, hand-tied knot by knot.',
     '/images/salon.webp', FALSE, 80);
INSERT INTO product_highlights (product_id, position, highlight) VALUES
    (8, 0, 'Ear-to-ear coverage'),
    (8, 1, '150% density'),
    (8, 2, 'Melts into every skin tone');
INSERT INTO products (id, slug, name, category, texture, origin, lengths, colors, min_order, description, image, featured, sort_order) VALUES
    (9, 'custom-full-lace-wig', 'Custom Full Lace Wig', 'WIG', 'Any texture', 'Raw Indian hair, made to order', '12" – 30"', 'Natural & custom colour', '1 piece',
     'Built to your cap size, density and hairline. Private-label packaging available for boutique brands.',
     '/images/curls.webp', FALSE, 90);
INSERT INTO product_highlights (product_id, position, highlight) VALUES
    (9, 0, 'Made to measure'),
    (9, 1, 'Private label ready'),
    (9, 2, '3–4 week lead time');

ALTER TABLE products ALTER COLUMN id RESTART WITH 100;
