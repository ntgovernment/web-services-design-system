export default {
  title: "CSS Components/Lists",
};

export const Default = {
  render: () => /*html*/ `
    <table class="story" id="table33779">
  <thead>
    <tr>
      <th id="table33779r1c1">
        unordered
      </th>
      <th id="table33779r1c2">
        ordered
      </th>
      <th id="table33779r1c3">
        ul.clean-list
      </th>
      <th id="table33779r1c4">
        ol.clean-list
      </th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td headers="table33779r1c1">
        <ul>
          <li>
            item 1
          </li>
          <li>
            item 2
          </li>
          <li>
            item 3
            <ul>
              <li>
                item 1
              </li>
              <li>
                item 2
              </li>
              <li>
                item 3
                <ul>
                  <li>
                    item 1
                  </li>
                  <li>
                    item 2
                  </li>
                  <li>
                    item 3
                  </li>
                </ul>
              </li>
            </ul>
          </li>
        </ul>
      </td>
      <td headers="table33779r1c2">
        <ol>
          <li>
            item 1
          </li>
          <li>
            item 2
          </li>
          <li>
            item 3
            <ol>
              <li>
                item 1
              </li>
              <li>
                item 2
              </li>
              <li>
                item 3
                <ol>
                  <li>
                    item 1
                  </li>
                  <li>
                    item 2
                  </li>
                  <li>
                    item 3
                  </li>
                </ol>
              </li>
            </ol>
          </li>

        </ol>
      </td>
      <td headers="table33779r1c3">
        <ul class="clean-list">
          <li>
            item 1
          </li>
          <li>
            item 2
          </li>
          <li>
            item 3
            <ul>
              <li>
                item 1
              </li>
              <li>
                item 2
              </li>
              <li>
                item 3
                <ul>
                  <li>
                    item 1
                  </li>
                  <li>
                    item 2
                  </li>
                  <li>
                    item 3
                  </li>
                </ul>
              </li>
            </ul>
          </li>
        </ul>
      </td>
      <td headers="table33779r1c4">
        <ol class="clean-list">
          <li>
            item 1
          </li>
          <li>
            item 2
          </li>
          <li>
            item 3
            <ol>
              <li>
                item 1
              </li>
              <li>
                item 2
              </li>
              <li>
                item 3
                <ol>
                  <li>
                    item 1
                  </li>
                  <li>
                    item 2
                  </li>
                  <li>
                    item 3
                  </li>
                </ol>
              </li>
            </ol>
          </li>
        </ol>
      </td>
    </tr>
  </tbody>
</table>
`,
};
