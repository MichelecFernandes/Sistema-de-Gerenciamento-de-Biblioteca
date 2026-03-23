# Sistema de Gerenciamento de Biblioteca

Este projeto tem como objetivo desenvolver um sistema de gerenciamento de biblioteca utilizando a versão mais recente do TypeScript.

A proposta consiste na criação de uma API com operações de CRUD (Create, Read, Update e Delete), conectada a um banco de dados.

## Requisitos Funcionais

O sistema deve disponibilizar uma API para o gerenciamento de livros, permitindo que uma aplicação front-end consuma esses dados.

A entidade `Livro` contém os seguintes atributos:

- título
- autor(a)
- ISBN
- ano de publicação

O projeto também inclui a entidade `Editora`, permitindo que:

- um livro pertença a uma editora
- uma editora possua vários livros

## Requisitos Técnicos

O desenvolvimento foi realizado com TypeScript, garantindo uma aplicação atualizada e com tipagem estática.

O sistema está integrado ao banco de dados PostgreSQL.
