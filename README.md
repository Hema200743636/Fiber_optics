# Fiber Optics website (ASP.NET Core 8, Razor Pages)

Bilingual (Arabic RTL / English) educational site. 5 pages: Home, How it works, Types, Uses, Contact. No database, no online payment.

Run: install the .NET 8 SDK, then `dotnet run` and open the printed URL.
Edit text: `wwwroot/js/site.js` (both languages). Contact email: set `CONTACT_EMAIL` at the top of the same file.
Publish: `dotnet publish -c Release -o out` and upload `out` to any ASP.NET Core host.

Put it on GitHub: create an empty repo on github.com, then in this folder run
`git init`, `git add .`, `git commit -m "Fiber optics site"`, and follow the "push an existing repository" commands GitHub shows on the empty repo page.
