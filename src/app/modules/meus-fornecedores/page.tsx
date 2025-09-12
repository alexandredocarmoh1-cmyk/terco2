
'use client';

import { modules } from '@/lib/course-data';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';

// Mock data, as per instructions. This would be replaced by a real data fetch.
const suppliersData = [
    { id: '5', name: 'TOK BIJOUXS', city: 'São Paulo-SP', description: 'Peças de montagem para bijuterias, acrílicos, pedrarias, pérolas, strass, ferramentas e acessórios.', phones: ['1132285869'], whatsapp: ['11989280242'], site_url: 'https://www.tokbijouxs.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '6', name: 'CRYSTAL RIO', city: 'Rio de Janeiro-RJ', description: 'Pedras naturais e sintéticas em fios, entremeios e pingentes.', phones: ['2125012387'], whatsapp: [], site_url: 'https://www.crystalrio.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '7', name: 'RL PEDRARIAS', city: 'São Paulo-SP', description: 'Peças para montagem de bijuterias como correntes, engrampados, cristais, strass, chaton, entre outros.', phones: [], whatsapp: ['11945342929', '11996986563'], site_url: null, instagram_url: 'https://www.instagram.com/rlpedrarias/', logo_url: null, badge: null },
    { id: '8', name: 'PEDRAS ENTREMEIOS', city: 'Rio de Janeiro-RJ', description: 'Peças de montagem para bijuterias, joias e semijoias, como entremeios, fios de pedras naturais, pérolas barrocas, acabamentos em prata 925, fios de zircônia, letras em madrepérola, entre outros.', phones: [], whatsapp: ['21987256039'], site_url: 'https://www.pedrasentremeios.com.br/', instagram_url: 'https://www.instagram.com/pedrasentremeios/', logo_url: null, badge: null },
    { id: '9', name: 'MILENA LEITE CRISTAIS', city: 'Guaratinguetá-SP', description: 'Peças para montagem de bijuterias - ABS, acrílico, resina, plástico, alfinete, contrapino, anéis, argolas, elos, bicos de pato, bases de brinco, cristais, pingentes, entre outros.', phones: ['1230137215'], whatsapp: ['21980770566'], site_url: 'https://www.milenaleitecristais.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '10', name: 'BIJUNIOR', city: 'Rio de Janeiro-RJ', description: 'Peças para montagem de bijuterias - tulipas, gargantilhas, pingentes de pedras, terminal tips, murano, fechos, pingentes variados, fio de cristal, fio de cascalho, fio frutas fimo, expositores, tags, entre outros.', phones: ['2125070327'], whatsapp: ['2122420047'], site_url: 'https://www.bijunior.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '11', name: 'PALÁCIO DOS CRISTAIS', city: 'Rio de Janeiro-RJ', description: 'Chatons, strass a metro, paetês, miçangas, pedras, ferramentas, colas, mantas, ABS, cristais, pérolas, entre outros.', phones: ['2122222244'], whatsapp: ['21984829226'], site_url: 'https://www.palaciodoscristais.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '12', name: 'LOURIS BIJOUX', city: 'São Paulo-SP', description: 'Anel, aviamentos, brincos, clutch, chaton, coleiras, conchas, correntes, couros, entremeios, ferramentas, fios, penas, pérolas, pingentes, pedras, resinas, strass, folheados, entre outros.', phones: ['1133266688'], whatsapp: ['11995956996'], site_url: 'https://www.lourisbijoux.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '13', name: 'STRASS E CIA', city: 'São Paulo-SP', description: 'Artigos religiosos, variados tipos de strass, cristais, miçangas, vidrilhos, pérolas, canutilhos, acrílicos, colas, ferramentas, linha infantil, miçangas letrinhas, entre outros.', phones: ['1133133324', '1133114200'], whatsapp: ['11943567738'], site_url: 'https://www.strasscia.com.br', instagram_url: null, logo_url: null, badge: null },
    { id: '14', name: 'MARIANA BIJOUX', city: 'São Paulo-SP', description: 'Miçangas tie-diy, miçangas de letrinhas, fecho mosquetão, ABS, miçangas, cristais, porcelana, vidrilhos, madrepérolas, correntes, bolas, ferramentas, fios e cordões, pedrarias, pérolas, entre outros.', phones: ['1132283875'], whatsapp: ['11943537522'], site_url: 'https://www.marianabijoux.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '15', name: 'NATHALIA BIJOUX', city: 'São Paulo-SP', description: 'Alfinetes, elos, colas, correntes, bases , fios e linhas, arames (cooper wire, alpaca, alumínio, inox, encapado, galvanizado, etc), bambu, búzios, madeira, madrepérola, pedras, entre outros.', phones: ['11943444127'], whatsapp: ['11943444127'], site_url: 'https://www.nathaliabijoux.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '16', name: 'BIG BIJUTERIA', city: 'São Paulo-SP', description: 'Acabamentos, berloques, embalagens, ferramentas, fios e cordões, fitas, pedrarias, pedras, pérolas, pingentes, strass, entre outros.', phones: ['1156818068'], whatsapp: ['11942110990'], site_url: 'http://www.bigbijuteria.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '17', name: 'MONTE BIJU', city: 'São Paulo-SP', description: 'Acrílicos importados, bolas facetadas, flor, acrílicos e contas, cristais, strass, chaton, ferramentas, kits de montagem, miçangas, madeira, cristal swarovski, entre outros.', phones: [], whatsapp: ['11974633447'], site_url: 'https://www.montebiju.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '18', name: 'CIA DA MONTAGEM', city: 'Recife-PE', description: 'Peças para montagem de bijuterias como acabamentos (alfinetes, argolinhas, contrapinos, tarraxas, terminais de colagem, etc), artigos de festa e artesanato, aviamentos, contas, fios, cordões e couros, pedrarias, metais, entre outros.', phones: [], whatsapp: ['81997740119'], site_url: 'https://ciadamontagem.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '19', name: 'SOPHIE FUNDIÇÃO', city: 'São Paulo-SP', description: 'Peças de fundição para bijuterias prontas ou desenhadas pela nossa equipe para brincos, colares, pulseiras, anéis com banho brilhante, envelhecido e pintura. Acessórios para roupas e artesanato em liga Zamac.', phones: ['1132278898'], whatsapp: ['11967347576'], site_url: 'https://www.sophiefundicao.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '20', name: 'CRISTAIS DE CURVELO', city: 'Curvelo-MG', description: 'Pedra bruta, pedra rolada, pingentes de cristais e de pedras naturais, drusas, pingentes de prata 950 e pedras naturais, anéis de pedras naturais e uma grande variedade de pedras naturais.', phones: ['3837221029', '38999658201'], whatsapp: ['38992056463'], site_url: 'https://www.cristaisdecurvelo.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '21', name: 'PEDRA MÍSTICA', city: 'São Lourenço-MG', description: 'Folheados (alfinetes, elos, pingentes, argolas, brincos, anéis, pulseiras, colares, conduítes, canutilhos, correntes, contrapinos, entremeios), fios de pedras preciosas, lapidados e caixas, entre outros.', phones: ['3533311429'], whatsapp: ['35988782632'], site_url: 'https://www.pedramistica.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '22', name: 'NATURAL JOIAS', city: 'Atibaia-SP', description: 'Acessórios para biojoias, joias e semijoias (pedras naturais, folhas, madeiras, correntes, fechos, tarraxas, sementes, chifres, ossos, madrepérolas, couro tilápia, capim dourado, entre outros.', phones: ['1144133573'], whatsapp: [], site_url: 'https://www.naturaljoias.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '23', name: 'STEPHANIE BIJOUX', city: 'São Paulo-SP', description: 'Miçangas, caixas organizadoras, ferramentas, colas, tintas, vidros, muranos, firmas, pedrarias, porcelanas, cordões, fios, linhas, conchas, madeiras, sementes, búzios, pedras naturais, metais, correntes, arames, pingentes, camafeus, entre outros.', phones: ['1132281004'], whatsapp: ['11965831456'], site_url: 'https://www.stephaniebijoux.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '24', name: 'PLQ', city: 'Limeira-SP', description: 'ABS, bases para brincos, brutos (colares, gargantilhas, pulseiras, tornozeleiras), componentes (alfinetes, argolinhas, fechos, pinos), correntes, estampados, fotocorrosão, pingentes, entre outros.', phones: ['1934539507'], whatsapp: ['19991984732'], site_url: 'https://www.plq.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '25', name: 'ROAL ACESSÓRIOS', city: 'Limeira-SP', description: 'Acessórios para bijuterias em metal, fotocorrosão, estamparia, pedras, pingentes, correntes, ABS, usinadas, dupla face, diamantadas, entre outros. Vendem no bruto.', phones: ['1934517300', '1934513262', '1934956971', '1934521499'], whatsapp: ['19983221320'], site_url: 'http://www.roalacessorios.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '26', name: 'CLICK FOLHEADOS', city: 'Limeira-SP', description: 'Acessórios para montagem de bijuterias folheadas a ouro, como elos, fechos, entremeios, além de peças prontas para revenda.', phones: ['1937030228'], whatsapp: ['19988938246'], site_url: 'https://www.clickfolheados.com.br/acessorios-e-fechospara-montagem-folheados-a-ouro', instagram_url: null, logo_url: null, badge: null },
    { id: '27', name: 'PINK BIJOUX', city: 'São Paulo-SP', description: 'Peças para montagem de bijuterias como pingentes, berloques, firma de murano, cordões, tassel, fechos, acrílicos, ABS, alfinetes, argolinhas, canecas, charneiras, contrapinos, entre outros.', phones: ['1132274105'], whatsapp: [], site_url: 'https://www.pinkbijoux.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '28', name: 'ALLANA B CORRENTARIA', city: 'São José do Rio Preto-SP', description: 'Correntes, Pulseiras Ocas e Fechos (componentes).', phones: [], whatsapp: ['17982269660'], site_url: null, instagram_url: 'https://www.instagram.com/allanabcorrentes/', logo_url: null, badge: null },
    { id: '29', name: 'DANI BRUTI', city: 'Limeira-SP', description: 'Variedade em correntaria bruta (correntes, fechos e acessórios).', phones: ['1934422407'], whatsapp: ['19999318796'], site_url: null, instagram_url: 'https://www.instagram.com/danibruti_brutos/', logo_url: null, badge: null },
    { id: '30', name: 'GABRIEL PEDRAS', city: 'Limeira-SP', description: 'Cascalho, pedras naturais, pérolas, pérola shell, cristais, entre outros.', phones: ['1930345983', '19981341505'], whatsapp: ['19983838777'], site_url: 'https://www.gabrielpedras.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '31', name: 'PARREIRA FOLHEADOS', city: 'Limeira-SP', description: 'Bases para brinco de pressão, tarraxas mágicas, base para brinco pino, peças prontas como anéis, brincos, colares e pulseiras folheados para revenda, embalagens, mostruários, pingentes.', phones: ['1934450332'], whatsapp: ['19984609935', '19997728278'], site_url: 'https://www.parreirafolheados.com.br/bases-de-brincopara-montagem', instagram_url: null, logo_url: null, badge: null },
    { id: '32', name: 'ART STONES', city: 'Peruíbe-SP', description: 'Acessórios para japamala, pulseiras masculinas, pedras, couro, cordões, madeiras, cristais de vidro, fios de pedra, pérolas naturais, pérola shell, muranos, pingentes, arames, fios, fechos, terminais, argolas, entremeios, caixarias, bases para brinco, acessórios e folheados a ouro e prata 925, entre outros.', phones: ['1334534928'], whatsapp: ['13997347477'], site_url: 'https://www.artstones.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '33', name: 'THIAGO MADEIRA', city: 'São Paulo-SP', description: 'Acessórios de montagem de joias e semi joias, bijuterias e peças em geral. Temos todos os banhos, Dourado (folheação), Ouro Vintage, Níquel, Grafite, Niquel pintado, Ouro velho dentre outros. Temos todos os materiais tais como: Ferro, Latão, Aço Inox, Alumínio.', phones: ['1239535773'], whatsapp: ['12991402826', '12991957849'], site_url: 'https://www.tudoparamontagem.com.br/', instagram_url: 'https://www.instagram.com/thiagomadeira_oficial/', logo_url: null, badge: null },
    { id: '34', name: 'REALEN FOLHEADOS', city: 'Limeira-SP', description: 'A Realen Folheados trabalha exclusivamente na prestação de serviço em revestimento de peças em três metais nobres: o Ouro, a Prata e o Ródio.', phones: ['1934414060', '1934538879'], whatsapp: ['19998907606'], site_url: 'https://www.realen.com.br', instagram_url: null, logo_url: null, badge: null },
    { id: '35', name: 'SUELI RENÊ', city: 'Limeira-SP', description: 'Acessórios em tudo de latão. Tubos, argolas, entremeios, pingentes, pulseira, anel, aliança, base de brinco, fios. Tudo no bruto.', phones: [], whatsapp: ['19971700746'], site_url: 'https://suelirene.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '36', name: 'ACESSÓRIOS ESTRELA', city: 'Limeira-SP', description: 'Acessórios para montagem de bijuterias em fotocorrosão, latão e inox, como entremeios, pingentes, correntes, letras, bases de brinco, brincos, entre outros.', phones: ['1934457700', '1934431747'], whatsapp: ['19983151046'], site_url: 'https://www.acessoriosestrela.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '37', name: 'DITA BIJUTERIAS', city: 'Joinville-SC', description: 'Apliques, botões, acessórios, acrílico, pérola, cabedais, cordões, colas, cristais, strass, fitas, ferramentas, lonitas, conchas, madeiras, fio de cristal, pedras naturais, pingentes, ABS, chatons, embalagens.', phones: ['4734332562'], whatsapp: ['47991478794'], site_url: 'https://www.ditabijuterias.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '38', name: 'JADE STONE', city: 'São Paulo-SP', description: 'Variedade em pedras naturais, micro pedras, pérolas naturais, pérolas shell, madrepérolas, entre outros.', phones: [], whatsapp: ['11995575987'], site_url: 'https://www.jadestone.com.br/', instagram_url: 'https://www.instagram.com/jadestone_bijoux/', logo_url: null, badge: null },
    { id: '39', name: 'TARTU\'S IMPORTADORA', city: 'São Paulo-SP', description: 'Fechos, acabamentos, couros, resinas, pedras naturais, cordões, entre outros. *Vendas somente através de cadastro aprovado', phones: [], whatsapp: ['1133266609'], site_url: 'https://www.tartus.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '40', name: 'SAVIO STRASS', city: 'Limeira-SP', description: 'Variedade em strass, pérolas, zirconias, brincos, pingentes em latão, entre outros.', phones: ['4734332562'], whatsapp: ['19997101892'], site_url: 'http://www.saviostrass.com.br/', instagram_url: 'https://www.instagram.com/saviostrass/', logo_url: null, badge: null },
    { id: '41', name: 'ORNELLAS PEDRARIAS', city: 'Belo Horizonte-MG', description: 'Variedade em pedras naturais, bases de brincos, contrapinos, tarraxas, fios de cristais, pérolas, miçangas, entre outros.', phones: [], whatsapp: ['31982217959', '3134865525'], site_url: 'https://www.ornellaspedrarias.com.br/', instagram_url: 'https://www.instagram.com/ornellaspedrarias/', logo_url: null, badge: null },
    { id: '42', name: 'METALBURGO', city: 'Novo Hamburgo-RS', description: 'Variedade em pingentes de metal, esmaltados, entremeios, anéis, pulseiras, entre outros. *Mesmo estilo dos produtos da Altero.', phones: [], whatsapp: ['5135275461', '5191491640'], site_url: 'https://metalburgo.com.br/#/', instagram_url: 'https://www.instagram.com/metalburgo_store/', logo_url: null, badge: null },
    { id: '43', name: 'MIX METAIS BIJUTERIAS', city: 'São Paulo-SP', description: 'Fechos, acabamentos, bases de brincos, pingentes variados, entremeios, alças de bolsas, entre outros. *Mesmo estilo dos produtos da Altero e Metalburgo', phones: ['1133122830'], whatsapp: ['11974054036'], site_url: null, instagram_url: 'https://www.instagram.com/mixmetais_bijuterias/', logo_url: null, badge: null },
    { id: '44', name: 'MIX METAIS AVIAMENTOS', city: 'São Paulo-SP', description: 'Variedade em aviamentos de metal. Pingentes, botões, fivelas para cintos, ponteiras, entre outros.', phones: ['1133517400'], whatsapp: ['11950376864'], site_url: 'https://www.mixmetaisaviamentos.com.br/', instagram_url: 'https://www.instagram.com/mixmetais/', logo_url: null, badge: null },
    { id: '45', name: 'NINA BIJOUX', city: 'Fortaleza-CE', description: 'Variedade de peças para montagem de bijuterias como fimo, acrílico, aplique, engrampado de strass, alfinete, contrapino, tarraxa, arame, mola de pulseira, argola, artigos religiosos, artigos infantis, entre outros.', phones: ['8532542771'], whatsapp: [], site_url: 'https://www.ninabijoux.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '46', name: 'KITA BIJUTERIAS', city: 'Salvador-BA', description: 'Variedade de materiais para artesanato e bijuterias. Pedras naturais, pérolas shell, pérolas de vidro, pérola barroca, contas de madeira, miçanga, madrepérolas, cristais, pingentes, berloques, contas de acrílico, cordões, fios, entre outros.', phones: [], whatsapp: ['7130118686'], site_url: 'http://www.kita.com.br', instagram_url: null, logo_url: null, badge: null },
    { id: '47', name: 'DAIMARU MAGAZINE', city: 'Salvador-BA', description: 'Variedade de materiais para artesanato e bijuterias. Pedras naturais, pérolas, contas de madeira, miçanga, madrepérolas, cristais, pingentes, berloques, contas de acrílico, cordões, fios, entre outros.', phones: [], whatsapp: ['7130323250'], site_url: null, instagram_url: null, logo_url: null, badge: null },
    { id: '48', name: 'LADEIRA BIJUTERIAS', city: 'São Paulo-SP', description: 'Grande variedade em peças de bijuterias e artesanato como búzios e conchas, sementes de açaí, aviamentos, aplicador hotfix, camurça, faixa de espelho, laços, cristais, pedrarias, pérolas ABS, contas ABS, chaton.', phones: ['1133120795'], whatsapp: ['11975445666'], site_url: 'http://www.ladeirabijuterias.com.br', instagram_url: null, logo_url: null, badge: null },
    { id: '49', name: 'ALTERO', city: 'Sapiranga-RS', description: 'Metais banhados para bolsas, chinelos, roupas e bijuterias, como bases para colar, correntes, pingentes, fechamentos, bridões, passadores, ferramentas, tubos, entremeios, berloques, argolas de montagem, ponteiras e terminais, tiras, etc..', phones: ['5121081010'], whatsapp: [], site_url: 'https://www.lojaaltero.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '50', name: 'NIL ARTE', city: 'São Paulo-SP', description: 'Metais para bijuterias como correntes, pingentes, argolas e elos, estamparias, fechos (anzol, bóia, canoa, fecho T, lagostinha, mosquetão), tubos, acabamentos, entre outros.', phones: ['1128325777'], whatsapp: ['11941068889', '11973525049', '11971389725'], site_url: 'https://www.nilarte.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '51', name: 'BEAD SHOP', city: 'São Paulo-SP', description: 'Botões, canutilhos, contas de murano, contas de porcelana, cristais lustres e decoração, cristais preciosa, embalagens, ferramentas, madeira, miçangas, peças para montagem, pedrarias para bordar, entre outros.', phones: ['1133116515'], whatsapp: ['11993567769'], site_url: 'https://www.beadshop.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '52', name: 'LDI CRISTAIS', city: 'São Paulo-SP', description: 'Pedrarias, contas de cristal, botão, canutilho, contas de madeira, contas de murano, correntes e fios de strass, cristal facetado, ferramentas, lustre, miçangas, peças para lustre, entre outros.', phones: ['1128238888', '1128238864'], whatsapp: [], site_url: 'https://www.ldicristais.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '53', name: 'TENDÊNCIA BIJUTERIAS', city: 'São Paulo-SP', description: 'Peças de montagem para bijuterias, especializada em metais. Bases para brincos, pingentes, bases para colares, berloques, cabides, canecas, entremeios, fecho T, passantes, pulseiras, terminais, tubos, entre outros.', phones: ['11964104607'], whatsapp: ['11964104607'], site_url: 'https://www.lojatendencia.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '54', name: 'SUNDAY ACCESSORY', city: 'São Paulo-SP', description: 'Variedade de pedras naturais, pérolas shell, pérolas de vidro, pérola barroca, contas de madeira, miçangas chinesas, madrepérolas, cristais, pingentes, berloques, contas de acrílico, cordões, fios, entre outros.', phones: ['1132278614'], whatsapp: ['11943455373'], site_url: 'http://www.sundayaccessory.com.br/loja/', instagram_url: null, logo_url: null, badge: null },
    { id: '55', name: 'LA VIE BIJOUX', city: 'São Paulo-SP', description: 'Variedade de pedras naturais, pérolas shell, pérolas de vidro, pérola barroca, murano, contas de madeira, madrepérolas, cristais, pingentes, berloques, contas de acrílico, cordões, fios, tassel, alfinetes, contrapinos, elos, travinhas, couros, entre outros.', phones: [], whatsapp: ['11953508016', '11959389815'], site_url: null, instagram_url: null, logo_url: null, badge: null },
    { id: '56', name: 'ORNAMENTA BIJOUX', city: 'São Paulo-SP', description: 'Pompom, miçangas de letrinhas, elos de acrílico, canutilhos, contas de acrílico, pedras naturais, pedras de resina, chatons, tassel, cristais, madrepérolas, chatons, fios, cordões, strass, ferramentas, entre outros.', phones: ['1133289559'], whatsapp: ['11984208142'], site_url: null, instagram_url: null, logo_url: null, badge: null },
    { id: '57', name: 'AMAZON GALVÂNICA', city: 'Limeira-SP', description: 'Banhos para bijuterias, joias e semijoias. Banho em Ouro (várias cores) | Banho em Prata | Banho em Ródio Branco | Banho em Ródio Negro | Banho em Grafite | Banho Verniz Diamond |Antialérgico | Aplicação de caneta em Ródio | Colagem | Envelhecimento | Resina', phones: ['1937929005', '1937929006'], whatsapp: ['19987021010'], site_url: 'http://www.amazongalvanica.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '58', name: 'OFIR GALVANOPLASTIA', city: 'Limeira-SP', description: 'Banhos com tratamento hipoalergênico folheados a ouro, prata, ródio e ródio negro.', phones: [], whatsapp: ['19996202122'], site_url: 'http://ofirgalvanoplastia.com.br/', instagram_url: null, logo_url: null, badge: null },
    { id: '59', name: 'JMD FOLHEADOS', city: 'Limeira-SP', description: 'Banhos OURO | PRATA |GRAFITE |RÓDIO BRANCO |RÓDIO NEGRO. Verniz Tarniban, verniz Allianz, verniz cataforético. Não possuem mínimo para banhos no ouro e prata. Ródio branco e ródio negro somente acima de 100g.', phones: ['1934498622'], whatsapp: ['19987680894'], site_url: null, instagram_url: 'https://www.instagram.com/jmdfolheados/', logo_url: null, badge: null },
    { id: '60', name: 'GALVANUP', city: 'Limeira-SP', description: 'BANHO EM SEMIJOIAS OURO | PRATA | RÓDIO Verniz alemão de alta qualidade. Quantidade mínima 500g.', phones: ['1334534928'], whatsapp: ['13997347477'], site_url: 'https://galvanup.com.br/', instagram_url: 'https://www.instagram.com/galvanup/', logo_url: null, badge: null },
    { id: '61', name: 'FC JOIAS', city: 'Limeira-SP', description: 'Prestação de serviços de banho em joias. Ouro, Prata, Ródio, Ródio Negro e Noctis.', phones: ['1934527578'], whatsapp: ['19987223323', '19987223320'], site_url: 'https://www.fcjoias.com.br', instagram_url: null, logo_url: null, badge: null },
    { id: '62', name: 'RV GALVANOPLASTIA', city: 'Limeira-SP', description: 'Banhos em Ouro, Prata, Ródio branco, Ródio negro, Free Ródio, Extra White Rv, Grafite, além de aplique de ródio, resina e colagem. Não exige quantidade mínima.', phones: ['1934970966'], whatsapp: ['19981789192'], site_url: 'https://rvgalvanoplastia.com.br/', instagram_url: 'https://www.instagram.com/rvgalvanoplastia/', logo_url: null, badge: null }
];


export default function MeusFornecedoresPage() {
  const [suppliers, setSuppliers] = useState(suppliersData);
  const [filteredSuppliers, setFilteredSuppliers] = useState(suppliersData);
  const [query, setQuery] = useState('');

  const module = modules.find(m => m.link === '/modules/meus-fornecedores');

  useEffect(() => {
    // This is where you would fetch data from a CMS or API
    // For now, we use the mock data
    const list = suppliers.filter(s => 
      !query || (`${s.name} ${s.city} ${s.description}`).toLowerCase().includes(query.toLowerCase())
    );
    setFilteredSuppliers(list);
  }, [query, suppliers]);


  if (!module) {
    notFound();
  }

  const num = (s: string) => String(s||"").replace(/\D/g,"");
  const waMsg = encodeURIComponent("Olá! Vim do curso de Terços e gostaria de informações/preços.");
  const makeWA = (n: string) => `https://wa.me/55${num(n)}?text=${waMsg}`;
  const initials = (t: string) => t.trim().split(/\s+/).slice(0,2).map(w=>w[0]||"").join("").toUpperCase() || "FX";

  return (
    <>
      <style>{`
        :root{ 
          --gold:#D2A85C; --cocoa:#4b2f1a; --amber:#935624; 
          --line:#e5e7eb; --muted:#6b7280; --green:#22c55e; --card:#fff; 
          --ink:#1f2937;
        }
        body { background-color: #F7F7F9; font-family: 'Inter', sans-serif; }
        .mod-hero{
          color:#fff; padding:32px 16px; border-radius:0 0 18px 18px;
          background:
            radial-gradient(1200px 500px at 85% -10%, rgba(255,255,255,.14), transparent 60%),
            radial-gradient(800px 600px at -10% 120%, rgba(255,210,130,.22), transparent 60%),
            linear-gradient(135deg, var(--cocoa) 0%, var(--amber) 45%, #d4a764 100%);
        }
        .mod-wrap{max-width:1050px;margin:0 auto}
        .mod-hero h1{margin:0 0 6px;font-size:28px; font-family: 'Poppins', sans-serif;}
        .mod-sub{margin:0 0 8px;opacity:.95}
        
        #forn-toolbar{display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin:14px 0}
        #forn-toolbar .search{flex:1;min-width:260px;display:flex;align-items:center;background:#fff;border:1px solid var(--line);border-radius:12px;padding:10px 12px}
        #forn-toolbar input{border:0;outline:0;width:100%;font:inherit; background: transparent;}
        .small{font-size:12px;color:var(--muted)}
        .grid{display:grid;gap:14px}
        @media(min-width:740px){.grid{grid-template-columns:1fr 1fr}}
        @media(min-width:1080px){.grid{grid-template-columns:1fr 1fr 1fr}}
        .card{position:relative;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px;display:flex;flex-direction:column;gap:12px;transition:.2s}
        .card:hover{box-shadow:0 10px 24px rgba(0,0,0,.06);transform:translateY(-2px)}
        .head{display:flex;gap:12px;align-items:center}
        .logo{width:56px;height:56px;border-radius:12px;background:#f4f4f6;color:#555;display:flex;align-items:center;justify-content:center;font-weight:700; object-fit: cover;}
        .name{font-weight:700}
        .city{font-size:12px;color:var(--muted)}
        .desc{font-size:14px;color:#374151;line-height:1.45;max-height:6.9em;overflow:hidden}
        .btnrow{display:flex;flex-wrap:wrap;gap:8px; margin-top: auto; padding-top: 12px;}
        .btn{display: inline-flex; align-items: center; justify-content: center; padding:9px 12px;border:1px solid var(--line);border-radius:10px;background:#fff;font-weight:600;font-size:14px;text-decoration:none;color:#1f2937}
        .btn:hover{background:#f7f7f7}
        .btn.wa{background:var(--green);border-color:var(--green);color:#fff}
        .btn.site{background:#2563eb;border-color:#2563eb;color:#fff}
        .btn.call{background:#808080;border-color:#808080;color:#fff}
        .btn.ig{background:#8a3ab9;border-color:#8a3ab9;color:#fff}
        .badge{position:absolute;top:10px;right:10px;background:#fde68a;color:#7c5b13;font-weight:700;padding:4px 8px;border-radius:999px;font-size:12px}
        .back-btn-container { max-width:1050px;margin:16px auto;padding:0 16px; }
        .mod-progress{
          max-width: 320px;
          margin: 42px auto; 
          padding:16px;border:1px solid var(--line);border-radius:14px;
          background:#fff;display:flex; flex-direction: column; align-items:flex-start; gap:12px;
          text-align: center;
        }
        .mod-progress div {
          width: 100%;
        }
        .mod-progress strong { font-family: 'Poppins', sans-serif; }
        .mod-progress .btn-primary {
          margin: 0 auto;
        }
        .btn-primary{display:inline-flex;align-items:center;justify-content:center;padding:10px 14px;border-radius:10px;
          background:linear-gradient(180deg,#f1c76c,#d1a45a);color:#2b210f;text-decoration:none;border:1px solid rgba(0,0,0,.08); font-weight: 600;}
        .btn-primary:hover { background:linear-gradient(180deg,#e9bf61,#c89c52); }
      `}</style>
      
      <div className="back-btn-container">
          <Button asChild variant="ghost">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar para os Módulos
            </Link>
          </Button>
      </div>

      <header className="mod-hero">
        <div className="mod-wrap">
          <h1 id="modTitle">{module.title}</h1>
          <p className="mod-sub" id="modSub">{module.description}</p>
        </div>
      </header>

      <main className="mod-wrap px-4">
        <section id="forn-toolbar">
          <div className="search">
            <input 
              id="sup-q" 
              placeholder="Buscar por nome, cidade ou descrição..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div id="sup-count" className="small">
            {filteredSuppliers.length} fornecedor{filteredSuppliers.length !== 1 ? 'es' : ''}
          </div>
        </section>
        
        <section id="sup-grid" className="grid">
          {filteredSuppliers.length > 0 ? filteredSuppliers.map(s => {
              const wa  = (s.whatsapp?.length) ? makeWA(s.whatsapp[0]) : null;
              const tel = (s.phones?.length)   ? `tel:${num(s.phones[0])}` : null;
              const site= s.site_url || null;
              const ig  = s.instagram_url || null;
              return (
                <article className="card" data-id={s.id||''} key={s.id}>
                  {s.badge && <span className="badge">{s.badge}</span>}
                  <div className="head">
                    {s.logo_url 
                      ? <img className="logo" src={s.logo_url} alt={`Logo ${s.name}`} />
                      : <div className="logo">{initials(s.name)}</div>
                    }
                    <div>
                      <div className="name">{s.name||''}</div>
                      <div className="city">{s.city||''}</div>
                    </div>
                  </div>
                  <div className="desc">{s.description||''}</div>
                  <div className="btnrow">
                    {wa   && <a className="btn wa" target="_blank" rel="noopener" href={wa}>WhatsApp</a>}
                    {site && <a className="btn site" target="_blank" rel="noopener" href={site}>Site</a>}
                    {tel  && <a className="btn call" href={tel}>Ligar</a>}
                    {ig   && <a className="btn ig" target="_blank" rel="noopener" href={ig}>Instagram</a>}
                  </div>
                </article>
              )
          }) : <div className="small">Nenhum fornecedor encontrado.</div>}
        </section>
      </main>

       <aside className="mod-progress">
        <div>
          <strong>Parabéns pelo progresso! 🎉</strong>
          <p className="text-sm text-muted-foreground mt-1">Continue sua jornada explorando outros módulos disponíveis.</p>
        </div>
        <Link href="/" className="btn-primary">Ver Todos os Módulos</Link>
      </aside>
      
      <footer className="bg-accent text-accent-foreground py-4 mt-16">
        <div className="container mx-auto text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Rosarium Portal. Todos os direitos reservados.</p>
        </div>
      </footer>
    </>
  );
}
