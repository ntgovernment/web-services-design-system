import { componentAttrs } from "../_utils/component.helper";

export default {
  async main(input = {}) {
    const { body = '' } = input;

    return /*html*/`
<div ${componentAttrs("callout", input)}>
  <div class="callout__border"></div>
  <div class="callout__content">
    <div class="callout__body" data-sq-field="body">${body}</div>
  </div>
</div>
`;
  },
};
