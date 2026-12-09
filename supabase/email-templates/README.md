# Templates de e-mail (Supabase Auth)

Cada template tem um `.html` (corpo) e um `.subject.txt` (assunto).
Cole em **Authentication → Emails → Templates** (requer SMTP próprio).

| Arquivo | Template no Supabase |
|---|---|
| confirmacao | Confirm sign up |
| convite | Invite user |
| link-de-login | Magic link or OTP |
| troca-de-email | Change email address |
| redefinir-senha | Reset password |
| reautenticacao | Reauthentication |

Variáveis usadas: `{{ .ConfirmationURL }}`, `{{ .Email }}`, `{{ .NewEmail }}`, `{{ .Token }}`, `{{ .SiteURL }}`.

Obs.: no login por link, usuário novo recebe "confirmacao" e usuário existente recebe "link-de-login".
