# Domínio

Escolhido para sugerir: **`diadacaneta.com.br`**. Consultado no [Registro.br](https://registro.br/) em 28/12/2026: livre. Só fica seu depois de pago.

## Antes de pagar

- [ ] Pesquisar o nome no INPI, em [busca.inpi.gov.br](https://busca.inpi.gov.br/): entrar sem login, Marca, pesquisa **Radical**, "dia da caneta" e "diadacaneta", nas classes 9 (aplicativos) e 42 (software). Registrar aqui a data e o resultado
- [ ] Criar um e-mail só do app. O Registro.br publica o **nome, parte do CPF e o e-mail de contato** de pessoa física. Com CNPJ, publica também telefone e endereço ([política](https://registro.br/politica-de-privacidade/))

Domínio e marca são coisas diferentes: ter o endereço não dá direito ao nome. "Caneta" descreve o assunto, então o INPI pode negar ou limitar a marca. Pesquisar evita usar o nome de outra pessoa; pedir o registro pode esperar.

## Comprar

- [ ] Conta no Registro.br com CPF, por quem vai ser dono do app
- [ ] Token (verificação em duas etapas) em Segurança, e os códigos de recuperação guardados fora do computador
- [ ] Registrar `diadacaneta.com.br` por 1 ano: [R$ 40](https://registro.br/ajuda/pagamento-de-dominio/), por Pix, cartão ou boleto
- [ ] Sem servidor DNS próprio: deixar os do Registro.br, que vêm por padrão

O Registro.br alerta para [cobranças falsas](https://registro.br/cobrancas-indevidas) enviadas a donos de domínio. Pague só pela sua conta no site.

## Ligar ao app (depois da hospedagem)

Um domínio sem hospedagem não mostra nada, e isso é normal.

1. Na hospedagem: registros A e AAAA do endereço principal.
2. No Clerk, em produção: registros CNAME que o painel mostra. A produção do Clerk exige domínio próprio.
3. `APP_URL` com `https://diadacaneta.com.br` e `pnpm launch:check`.
4. Conferir HTTPS, login e `/emergencia` no celular.
