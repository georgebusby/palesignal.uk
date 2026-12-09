
const target = document.querySelector('#mix-catalogue');

function node(tag, text, cls) {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (cls) el.className = cls;
    return el;
}

function render(mixes) {

    target.replaceChildren();

    if (!mixes.length) {
        target.textContent = 'New mixes coming soon.';
        return;
    }

    // Sort newest first, if every mix has a valid date.
    if (mixes.every(mix => mix.date &&
        Number.isFinite(Date.parse(mix.date)))) {
        mixes = [...mixes].sort((a, b) =>
            Date.parse(b.date) - Date.parse(a.date)
        );
    }

    // Validate Mixcloud URLs before assigning featured status.
    const validMixes = mixes.filter(mix => {
        try {
            return new URL(mix.url).origin ===
                'https://www.mixcloud.com';
        } catch {
            return false;
        }
    });

    if (!validMixes.length) {
        target.textContent = 'New mixes coming soon.';
        return;
    }

    // Feature an explicitly selected mix; otherwise show the archive evenly.
    const featuredIndex = validMixes.findIndex(mix => mix.featured === true);
    if (featuredIndex > 0) {
        const [featured] = validMixes.splice(featuredIndex, 1);
        validMixes.unshift(featured);
    }

    // Automatically adapt the catalogue layout.
    target.classList.toggle('compact', validMixes.length >= 5);

    validMixes.forEach((mix, i) => {
        const isFeatured = featuredIndex >= 0 && i === 0;

        const url = new URL(mix.url);

        const card = node(
            'article',
            null,
            isFeatured ? 'mix featured' : 'mix'
        );

        // Artwork
        const img = node('img');
        img.src = mix.artwork;
        img.alt = '';
        img.width = 1000;
        img.height = 1000;
        img.loading = i === 0 ? 'eager' : 'lazy';
        img.decoding = 'async';

        card.append(img);

        // Mix information
        const info = node('div', null, 'mix-info');

        info.append(
            node('p',
                isFeatured ? 'LATEST MIX' : 'FROM THE ARCHIVE',
                'eyebrow'
            ),
            node('h3', mix.title),
            node('p', mix.duration)
        );

        if (mix.description) {
            info.append(node('p', mix.description));
        }

        // Lazy-loaded Mixcloud player
        const details = node('details');
        const summary = node('summary', 'Listen here');

        details.append(summary);

        details.addEventListener('toggle', () => {

            if (details.open &&
                !details.querySelector('iframe')) {

                const frame = node('iframe');

                frame.title = 'Mixcloud player: ' + mix.title;

                frame.src =
                    'https://www.mixcloud.com/widget/iframe/' +
                    '?hide_cover=1&mini=1&feed=' +
                    encodeURIComponent(url.pathname);

                frame.width = '100%';
                frame.height = '60';
                frame.allow = 'autoplay';

                details.append(frame);
            }
        });

        const link = node('a', 'Open in Mixcloud ↗');
        link.href = url.href;

        info.append(details, link);
        card.append(info);
        target.append(card);
    });
}

fetch('mixes.json')
    .then(r => {
        if (!r.ok) throw Error('Catalogue unavailable');
        return r.json();
    })
    .then(render)
    .catch(() => {
        target.textContent =
            'The catalogue is temporarily unavailable. ' +
            'Listen via the Mixcloud link below.';
    });

