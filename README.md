# Relatório Fotográfico – APK para Android

Aplicativo Android do **Relatório Fotográfico** (o mesmo app do repositório [Relat-rio-Fotogr-fico-](https://github.com/guilhermepoliveira/Relat-rio-Fotogr-fico-)), pronto para instalar nos celulares.

## Baixar

**[⬇ Baixar Relatorio-Fotografico.apk (versão mais recente)](https://github.com/guilhermepoliveira/Relatorio_fotogr-ficoTBAPK/releases/latest/download/Relatorio-Fotografico.apk)**

Ou veja todas as versões em [Releases](https://github.com/guilhermepoliveira/Relatorio_fotogr-ficoTBAPK/releases).

## O que o APK faz a mais que o site

- **Compartilhar qualquer formato:** PDF, Word (.docx) e Excel (.xlsx) vão direto para WhatsApp, WhatsApp Business, e-mail, Drive etc.
- **Salvar no celular:** os arquivos vão para a pasta **Downloads**.
- **Funciona sem internet:** o app inteiro está dentro do APK.
- Câmera e galeria integradas para as fotos.

## Instalar

- **Celulares gerenciados (Urmobo / MDM):** a TI envia o arquivo `Relatorio-Fotografico.apk` pelo painel como app da empresa.
- **Manualmente:** baixe o APK no celular, toque nele e permita “instalar apps desconhecidos” quando pedir.

Para atualizar, instale a versão nova por cima: os relatórios salvos continuam.
**Não desinstale** o app antes de atualizar, senão os relatórios salvos no celular são apagados
(faça antes a cópia de segurança .json pelo app).

## Como a versão nova é gerada

A cada envio (push) para a branch `main`, o GitHub Actions compila o APK assinado e publica em **Releases**
(arquivo `.github/workflows/apk.yml`). O app web fica em `app/src/main/assets/www/`.

A chave de assinatura é `app/release.jks` e a senha dela fica só no segredo **KEYSTORE_PASS**
(Settings › Secrets and variables › Actions). **Não apague nem troque a chave**, senão os celulares não aceitam a atualização.

## Autor

Desenvolvido por **[guilhermepoliveira](https://github.com/guilhermepoliveira)**.
