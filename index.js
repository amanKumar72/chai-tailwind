function applyClasses(nodes) {
  if (nodes.length === 0) {
    return;
  }
  nodes.forEach((element) => {
    // console.log('e',typeof element, element.classList, element)
    element?.classList?.forEach((cls) => {
      const [prefix, property, value] = cls.split("-");
      if (my_classes[`${prefix}-${property}`]) {
        console.log(typeof my_classes[`${prefix}-${property}`]);
        const style = my_classes[`${prefix}-${property}`](
          isNaN(Number(value)) ? value : `${value}`,
        );
        element.style.cssText += style;
      }
    });
    applyClasses(element.childNodes);
  });
}
const my_classes = {
  "chai-p": function (p=0) {
    return `padding: ${p}rem;`;
  },
  "chai-m": function (m=0) {
    return `margin: ${m}rem;`;
  },
  "chai-bg": function (bg="#fff") {
    return `background-color: ${bg};`;
  },
  "chai-text": function (text="#000") {
    return `color: ${text};`;
  },
  "chai-w": function (w) {
    return `width: ${w}rem;`;
  },
  "chai-h": function (h) {
    return `height: ${h}rem;`;
  },
  "chai-flex": function (flex="row") {
    return `display: flex; flex-direction: ${flex};`;
  },
  "chai-items": function (items="start") {
    return `align-items: ${items};`;
  },
  "chai-justify": function (justify="start") {
    return `justify-content: ${justify};`;
  },
  "chai-gap": function (gap=0) {
    return `gap: ${gap}rem;`;
  },
  "chai-border": function (border="1px solid #000") {
    return `border: ${border};`;
  },
  "chai-rounded": function (rounded="0") {
    return `border-radius: ${rounded};`;
  },
  "chai-shadow": function (shadow="none") {
    return `box-shadow: ${shadow};`;
  },
  "chai-font": function (font="sans-serif") {
    return `font-family: ${font};`;
  },
  "chai-text": function (text="16px") {
    return `font-size: ${text};`;
  },
  "chai-font-weight": function (weight="400") {
    return `font-weight: ${weight};`;
  },
  "chai-font-size": function (size="16px") {
    return `font-size: ${size};`;
  }

};
const areas = document.body.childNodes;
applyClasses(areas);
