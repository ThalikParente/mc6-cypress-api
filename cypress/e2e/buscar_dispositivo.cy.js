// suite funcionalidade
//cenários
/// <reference types="cypress"/>
describe('Buscar dispositivos', () => {

    it('Buscar dispositiivo existente', () => {
        cy.request({
            method: 'Get',
            url: '/objects/3'
        })
            .then((resposta) => {
                console.log('Minha resposta que esperei: ', resposta)
                expect(resposta.status).to.equal(200)
                expect(resposta.body.id).to.equal('3')
                expect(resposta.body.name).to.equal('Apple iPhone 12 Pro Max')
            })
    })

    it('Buscar dispositivo inexistente', () => {
        cy.request({
            method: 'GET',
            url: "/objects/xpto",
            failOnStatusCode: false
        })
        .then((resposta) => {
            expect(resposta.status).to.equal(404);
            expect(resposta.body.error).to.equal("Oject with id=xpto was not found.")
        })
    })

    it('Buscar dispositivo padrão', () => {
        
    })
})