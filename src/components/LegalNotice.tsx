export const LegalNotice = () => {
  return (
    <section className="legal-notice">
      <div className="container">
        <h1>Legal Notice</h1>
        
        <div className="legal-content">
          <h2>Information Duty</h2>
          <p>
            In compliance with the duty of information contained in article 10 of Law 34/2002, 
            of 11 July, on Information Society Services and Electronic Commerce (LSSICE), 
            the owner of the website, informs you of the following:
          </p>

          <h3>Website Owner</h3>
          <p>
            [Your Company Name]<br />
            [Company Address]<br />
            [City, Postal Code]<br />
            [Country]
          </p>

          <h3>Contact Information</h3>
          <p>
            Email: [contact@company.com]<br />
            Phone: [+XX XXX XXX XXX]
          </p>

          <h3>Legal Responsibility</h3>
          <p>
            The information contained in this website is provided on an &quot;as is&quot; basis without 
            warranties of any kind, express or implied. The owner reserves the right to modify 
            the content at any time without prior notice.
          </p>

          <h3>Intellectual Property</h3>
          <p>
            All content included on this website, including but not limited to text, graphics, 
            logos, images, and software, is the property of [Company Name] or its content suppliers 
            and is protected by international copyright laws.
          </p>

          <h3>Limitations of Liability</h3>
          <p>
            In no event shall [Company Name] be liable for any damages (including, without limitation, 
            damages for loss of data or profit) arising from your access to or inability to access 
            or use the website or its content.
          </p>

          <h3>Links to Third-Party Websites</h3>
          <p>
            This website may contain links to other websites. We are not responsible for the content, 
            accuracy, or practices of any third-party websites. Your access to and use of third-party 
            websites are at your own risk and subject to the terms and conditions of those websites.
          </p>

          <h3>Cookies and Tracking</h3>
          <p>
            This website uses cookies and similar tracking technologies. By accessing this website, 
            you consent to the use of cookies in accordance with our Cookie Policy.
          </p>

          <h3>Disclaimer</h3>
          <p>
            The information provided on this website is for informational purposes only and should 
            not be considered as legal, financial, or professional advice. Please consult with 
            appropriate professionals before making any decisions based on the information provided.
          </p>

          <h3>Governing Law</h3>
          <p>
            These terms and conditions are governed by and construed in accordance with the laws 
            of [Jurisdiction], and you irrevocably submit to the exclusive jurisdiction of the 
            courts located in [Location].
          </p>

          <h3>Updates to Terms</h3>
          <p>
            We reserve the right to update or change these legal terms at any time. Your continued 
            use of the website following the posting of revised terms means that you accept and 
            agree to the changes.
          </p>

          <p className="last-updated">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>
      </div>
    </section>
  );
};
