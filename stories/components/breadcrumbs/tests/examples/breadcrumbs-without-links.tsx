import Breadcrumbs from '@semcore/breadcrumbs';
import React from 'react';

const Demo = () => (
  <>
    <Breadcrumbs>
      <Breadcrumbs.Item>Non link breadcrumbs 1 - Section of website</Breadcrumbs.Item>
      <Breadcrumbs.Item>Non link breadcrumbs 2 - Subsection of website</Breadcrumbs.Item>
      <Breadcrumbs.Item active>Active current page</Breadcrumbs.Item>
    </Breadcrumbs>
  </>

);
export default Demo;
