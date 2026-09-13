Prefer reproducing the reference's actual container logic rather than hardcoding
margin-left: 80px and margin-right: 80px if the existing architecture uses a
centered max-width container.

At a 1440px viewport, the desired behavior is:

viewport: 1440px
content/max-width: 1280px
left space: 80px
right space: 80px

So first check whether the correct implementation is something equivalent to:

max-width: 1280px;
width: 100%;
margin-inline: auto;
padding-inline: 0;

or another existing project pattern that produces the same result.

Do NOT simply add another wrapper or additional margins.

The key requirement is:
- At 1440px viewport → content area = 1280px
- left boundary = 80px
- right boundary = 80px
- no 24px horizontal padding on the page-wide container

If a max-width container already exists, modify that existing container instead of
creating a new one.

Also check for nested containers that may still impose the old:
margin: 160px auto;
padding: 24px;

Remove/adjust the source of those values at the appropriate parent level rather
than overriding them individually in every section.

After changing it, inspect the actual computed box model in DevTools and confirm
that the page-wide container is producing the intended 1280px content area at
1440px × 900px.

Do not change individual child widths just to make the screenshot look correct.
The children should naturally align once the correct parent container is fixed.