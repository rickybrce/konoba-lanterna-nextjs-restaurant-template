// Small credit link in the footer: "Website template: Ricky's Web Templates".
// The link is optional. You may remove it: delete <TemplateCredit /> from the
// footer of your template, or make this component return null.
// Keeping it is appreciated and helps us keep publishing free templates.
export default function TemplateCredit() {
  return (
    <>
      {" · "}
      Website template:{" "}
      <a href="https://www.rickyswebtemplates.com" className="underline underline-offset-2 transition hover:opacity-80">
        Ricky&apos;s Web Templates
      </a>
    </>
  );
}
