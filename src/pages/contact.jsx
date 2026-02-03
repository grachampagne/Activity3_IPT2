import React from 'react';
const Contact = () => (
    <div>
        <div>
            <h1>
            Q4: Why do we use the &lt;Link to="..."&gt; component instead of a standard HTML anchor tag &lt;a href="..."&gt;?dividual &lt;Route /&gt;?
            </h1>
        </div>
            <div>
                <p>
                The &lt;Link&gt; component from React Router is used for client-side navigation without causing a full page reload. In contrast, a standard HTML anchor tag (&lt;a&gt;) would trigger a full page refresh, which is not ideal in single-page applications (SPAs) built with React.
                </p>
            </div>
    </div>
);

export default Contact;

