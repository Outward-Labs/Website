// Creates the Outwards Labs application form in your Google account.
// 1. Open https://script.google.com and start a new project.
// 2. Replace the code with this file, then press Run and approve access.
// 3. Open the log and copy the "Link for applicants".
function createApplicationForm() {
  const form = FormApp.create('Apply to Outwards Labs');
  form.setDescription('Tell us who you are and what you would like to work on. ' +
    'We use this information only to review your application.');

  form.addTextItem().setTitle('Full name').setRequired(true);

  form.addTextItem().setTitle('Email').setRequired(true)
    .setValidation(FormApp.createTextValidation().requireTextIsEmail().build());

  form.addMultipleChoiceItem().setTitle('Role you are interested in')
    .setChoiceValues(['Research scientist', 'Research engineer', 'Intern', 'Data'])
    .showOtherOption(true).setRequired(true);

  form.addTextItem().setTitle('Where are you based?');

  form.addTextItem().setTitle('Link to your CV or LinkedIn profile')
    .setHelpText('If you share a file, make sure we can open the link.')
    .setRequired(true);

  form.addParagraphTextItem().setTitle('Why do you want to join us?');

  // Google Workspace accounts: let people outside your organization respond.
  try { form.setRequireLogin(false); } catch (e) { Logger.log('Login setting unchanged: ' + e); }

  // Publish so that the form accepts responses.
  try { form.setPublished(true); } catch (e) { Logger.log('Publish it from the form editor: ' + e); }

  Logger.log('Link for applicants: ' + form.getPublishedUrl());
  Logger.log('Edit the form and see responses: ' + form.getEditUrl());
}
