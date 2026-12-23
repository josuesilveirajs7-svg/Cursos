/* Recursos extras: Arena de Debate, Estudos de caso, Glossário, Linha do tempo, Bibliografia */
var EXTRAS = {};

/* ---------------- ARENA DE DEBATE ---------------- */
EXTRAS.arena = [
{
id: "fraude", tema: "Mediunidade", aula: "5-3",
objecao: "Todos os médiuns são fraudadores ou autoenganados. A história está cheia de médiuns pegos trapaceando.",
resposta: "Fraudes existem e Kardec já alertava contra elas; por isso exigia gratuidade e exame crítico. Mas generalizar de alguns casos para todos é um erro: houve médiuns estudados por décadas, como Leonora Piper, nunca flagrados, e muitos médiuns são claramente sinceros e não ganham nada com isso.",
treplica: "Sinceridade não é autenticidade: processos inconscientes (dissociação, criptomnésia) produzem conteúdos complexos em pessoas honestas. E 'nunca flagrado' não é 'comprovado'. A pergunta certa não é se o médium mente, mas se o conteúdo exige uma fonte externa.",
comentario: "O espírita acerta ao recusar a generalização 'todos fraudam'. O crítico acerta ao separar sinceridade de origem. O debate produtivo abandona a dicotomia fraude x espíritos e discute a terceira via: processos inconscientes, e como diferenciá-los de informação verificável e anômala."
},
{
id: "deuteronomio", tema: "Bíblia", aula: "8-3",
objecao: "A Bíblia proíbe claramente consultar os mortos (Deuteronômio 18,10-12). Quem pratica o Espiritismo desobedece a Deus.",
resposta: "A proibição estava ligada a práticas de adivinhação e cultos de povos vizinhos, com fins de interesse. O Espiritismo não adivinha o futuro nem cobra; busca consolo e ensino moral. Além disso, Jesus conversou com Moisés e Elias na Transfiguração. E o espírita não toma a Lei mosaica inteira como obrigatória (como, aliás, os cristãos também não).",
treplica: "O texto não distingue consulta 'boa' de 'má'; proíbe a prática em si. A Transfiguração foi iniciativa divina, não evocação humana. E dizer que nem toda a Lei mosaica vale hoje não resolve: o Novo Testamento também alerta contra espíritos enganadores (1 João 4,1).",
comentario: "O cerne aqui é a autoridade da Bíblia. Para o evangélico, o texto decide; para o espírita, ele é lido à luz da razão e do contexto. Os dois argumentos são internamente coerentes. O argumento da Transfiguração é engenhoso, mas vulnerável na questão de quem inicia o contato."
},
{
id: "memoria", tema: "Reencarnação", aula: "3-3",
objecao: "É injusto sofrer por algo de uma vida passada de que não se tem nenhuma memória. Responsabilidade sem lembrança não é justiça.",
resposta: "A reencarnação não é um tribunal que pune, é uma escola que educa. O espírito, entre as vidas, lembra e participa da escolha das provas; o esquecimento durante a encarnação é um benefício, que permite recomeçar sem culpas, ódios e vaidades. O aprendizado fica no caráter, não na memória dos fatos.",
treplica: "Se o espírito 'lembra entre as vidas', a pessoa que sofre agora, que é quem efetivamente sente a dor, não lembra. Em que sentido ela consentiu? E se o aprendizado fica 'no caráter', como saber que ele vem de outra vida, e não da genética e da educação?",
comentario: "O espírita está convencido pela distinção entre punição e educação, e pela ideia de consentimento prévio. O crítico, pela importância da continuidade psicológica para a identidade pessoal (tema clássico de John Locke). É um debate sobre o que faz alguém ser 'a mesma pessoa', e não só sobre fatos."
},
{
id: "cerebro", tema: "Alma e mente", aula: "3-2",
objecao: "A consciência é produzida pelo cérebro. Lesões, anestesias e drogas alteram a mente de modo específico. Quando o cérebro morre, a mente acaba.",
resposta: "As evidências mostram que o cérebro e a mente estão ligados, não que o cérebro produza a mente. Um rádio quebrado distorce a música, mas a emissora continua. O cérebro seria o instrumento do espírito. Além disso, a ciência ainda não explica como a experiência consciente surge da matéria (o 'problema difícil' da consciência).",
treplica: "Na analogia do rádio, podemos detectar a emissora de forma independente; no caso da mente, não. E as alterações causadas por lesões vão até o núcleo da pessoa (memória, personalidade, moralidade), o que é estranho se um espírito intacto estivesse só usando um instrumento defeituoso. O 'problema difícil' é real, mas é um problema em aberto, não uma prova da alma.",
comentario: "Os dois lados têm um ponto forte: a dependência é forte (crítico) e o problema difícil não está resolvido (espírita). Atenção ao argumento fraco 'a ciência não explica a consciência, logo há alma' (apelo às lacunas). O debate sério compara qual hipótese explica melhor o conjunto dos dados."
},
{
id: "vitima", tema: "Ética", aula: "3-4",
objecao: "A ideia de que o sofrimento é consequência de vidas passadas culpa as vítimas e torna as pessoas resignadas diante de injustiças.",
resposta: "A doutrina proíbe julgar o passado de alguém e manda aliviar todo sofrimento: a caridade é o centro da ética espírita. Nenhum espírita bem informado diz a uma vítima que ela 'mereceu'. E a rede de assistência espírita no Brasil mostra que a doutrina leva à ação, não à resignação.",
treplica: "O que a doutrina 'proíbe' e o que ela produz na prática podem ser diferentes. Frases como 'é carma' e 'é prova' circulam amplamente. Uma explicação que, em princípio, pode ser usada para dar sentido a qualquer sofrimento corre o risco de reduzir a indignação diante do que é injusto e evitável.",
comentario: "O espírita se apoia na letra da doutrina; o crítico, nos efeitos sociais observáveis. Ambos podem estar certos: a doutrina condena a culpabilização, e o risco de culpabilização existe. O debate se aprofunda quando se pergunta o que, na própria doutrina, protege contra esse uso."
},
{
id: "infalseavel", tema: "Método", aula: "4-3",
objecao: "O Espiritismo é infalseável: se o médium acerta, é o espírito; se erra, é um espírito mistificador ou o médium que interferiu. Nada pode contar contra.",
resposta: "A ideia de espíritos inferiores foi uma observação, anterior à doutrina, não um remendo. E há afirmações testáveis: informação verificável e desconhecida do médium, por exemplo. A doutrina também se declara corrigível pela ciência (A Gênese, I, 55).",
treplica: "A origem histórica do conceito não impede que ele funcione como imunização. O teste que importa é: alguém definiu, antes, que resultado contaria como refutação? E a cláusula de correção nunca foi aplicada aos pontos centrais.",
comentario: "Um ótimo exemplo de debate em que os dois lados estão parcialmente certos. A saída construtiva é concreta: definir protocolos com critérios prévios de sucesso e fracasso, como fazem alguns pesquisadores atuais."
},
{
id: "inferno", tema: "Moral", aula: "6-2",
objecao: "Negar o inferno eterno desrespeita a liberdade humana: se Deus garante que todos chegarão ao bem, a escolha de rejeitá-lo para sempre não é real.",
resposta: "A liberdade é real em cada escolha e define o caminho e o tempo de cada um. Mas nenhum espírito resiste para sempre ao bem, porque o sofrimento e o esclarecimento acabam despertando o arrependimento. Um Deus que deixasse alguém sofrer eternamente não seria perfeitamente bom.",
treplica: "Dizer que nenhum espírito resiste 'para sempre' é uma previsão sobre escolhas livres; se é garantida, a liberdade última não existe. A teologia cristã prefere preservar a seriedade da liberdade, mesmo ao custo de uma separação definitiva, que seria escolha da pessoa, não castigo de Deus.",
comentario: "Essa é a versão mais forte da objeção cristã, muito superior ao 'Deus castiga'. O nó é filosófico: liberdade e garantia de resultado são compatíveis? É a mesma discussão que existe entre teólogos cristãos universalistas e tradicionais."
},
{
id: "convergencia", tema: "Método", aula: "4-2",
objecao: "A tal concordância entre espíritos que Kardec usava como prova não vale nada: os médiuns compartilhavam a mesma cultura e liam as mesmas publicações.",
resposta: "O critério não é só a concordância, mas também o crivo da razão e da moral, que é independente da cultura de um grupo. E havia médiuns de lugares e formações diferentes, alguns que nunca tinham lido Kardec, dando respostas convergentes.",
treplica: "Sem registros detalhados de quem eram os médiuns, o que sabiam e como as perguntas foram feitas, não há como verificar essa independência. E as divergências (como a ausência de reencarnação nas mensagens anglo-saxãs) foram atribuídas a espíritos atrasados, o que esvazia o critério.",
comentario: "O espírita valoriza o princípio do método; o crítico, a sua aplicação. Uma resposta madura do espírita concederia que o método poderia ter sido aplicado com mais rigor e proporia como fazê-lo hoje."
},
{
id: "demonios", tema: "Cristianismo", aula: "5-1",
objecao: "Se algo real acontece nas sessões, não são os mortos: são demônios que se fazem passar por eles para enganar.",
resposta: "A doutrina espírita concorda que há espíritos enganadores, mas eles são espíritos humanos imperfeitos, não demônios eternos. E as comunicações espíritas, em geral, incentivam a caridade, a prece e o amor a Jesus: seria estranho um demônio fazer isso. 'Pelos frutos os conhecereis' (Mateus 7,16).",
treplica: "Paulo adverte que Satanás se disfarça de anjo de luz (2 Coríntios 11,14): mensagens bonitas podem levar a negar o essencial (a divindade de Cristo e a salvação pela graça), e isso seria justamente o engano. O critério 'frutos' precisa incluir a doutrina, não só a moral.",
comentario: "Aqui os dois lados aceitam uma causa espiritual real e discordam sobre sua natureza. O argumento dos frutos é forte para o espírita; a tréplica do disfarce é forte para o cristão, mas também pode imunizar a posição (qualquer fruto bom seria disfarce). Ambos podem cair em infalseabilidade."
},
{
id: "hebreus", tema: "Bíblia", aula: "8-2",
objecao: "Hebreus 9,27 diz que aos homens está ordenado morrerem uma só vez, vindo depois disso o juízo. Isso exclui a reencarnação.",
resposta: "O texto fala da morte do corpo: cada corpo morre uma só vez. Isso não exclui que o espírito tenha outros corpos. E o contexto de Hebreus é uma comparação com o sacrifício de Cristo, não um tratado sobre o destino da alma.",
treplica: "O texto liga a morte única ao juízo que vem depois, o que não se encaixa numa sequência de vidas. E a leitura 'cada corpo morre uma vez' é uma interpretação criada para acomodar a reencarnação, não algo que o autor de Hebreus tivesse em mente.",
comentario: "A tréplica tem a vantagem do contexto e da intenção do autor; a resposta espírita mostra que o texto pode ser lido de outra forma, mas com esforço. Lembre: para o espírita, a reencarnação não depende da Bíblia, então ele pode conceder que o texto não a apoia sem abandonar a tese."
},
{
id: "stevenson", tema: "Pesquisa", aula: "9-2",
objecao: "Os casos de crianças que 'lembram' vidas passadas vêm quase todos de culturas que acreditam em reencarnação. Isso mostra que são produtos da cultura.",
resposta: "Também há casos em países ocidentais, inclusive nos EUA e no Brasil. E o fato de haver mais casos onde se acredita pode significar que, nessas culturas, os pais escutam e registram o que as crianças dizem, em vez de reprimir. Os casos com anotações feitas antes da identificação da vida anterior são difíceis de atribuir à cultura.",
treplica: "A cultura não explica só a quantidade, mas também as características: em culturas que acreditam em mudança de sexo entre vidas, aparecem mais casos assim; onde não acreditam, menos. Isso sugere que a crença molda os casos. E os casos com registro prévio são uma minoria pequena.",
comentario: "Ambos os lados usam a mesma correlação com interpretações opostas (a cultura cria x a cultura permite ver). É um bom exercício de pensar em hipóteses que fariam previsões diferentes e em como testá-las."
},
{
id: "eqm", tema: "Pesquisa", aula: "9-2",
objecao: "As experiências de quase-morte são alucinações de um cérebro sem oxigênio. Não provam nada sobre a vida após a morte.",
resposta: "As EQMs ocorrem às vezes com o cérebro em situação de atividade muito reduzida, e incluem experiências lúcidas, organizadas e transformadoras. Há relatos de percepções verificáveis durante a parada cardíaca. A hipótese de que a consciência pode funcionar fora do cérebro explica isso de modo simples.",
treplica: "'Atividade reduzida' não é 'atividade zero', e as medições durante paradas cardíacas são limitadas. No teste mais direto (imagens escondidas no estudo AWARE), ninguém as viu. E experiências muito parecidas podem ser induzidas por drogas como a cetamina, o que reforça a explicação cerebral.",
comentario: "O espírita aponta a riqueza da experiência; o crítico, o resultado negativo do teste direto e a possibilidade de indução. Cuidado com o rótulo 'é só alucinação': ele não explica casos específicos. E com o 'prova a sobrevivência': os dados não chegam a tanto."
},
{
id: "racismo", tema: "História", aula: "6-3",
objecao: "Kardec reproduziu ideias racistas do século XIX sobre a 'inferioridade' de povos. Se os espíritos fossem superiores, não teriam repetido esses erros.",
resposta: "Kardec era um homem do seu tempo, e a doutrina distingue os princípios (igualdade dos espíritos, que não têm raça) das opiniões pessoais e científicas da época. Esses princípios, aliás, levaram Kardec a condenar a escravidão. A própria doutrina se declara corrigível, e espíritas atuais rejeitam essas passagens.",
treplica: "Algumas dessas ideias aparecem em textos apresentados como ensino ou desenvolvimento doutrinário, não apenas como opinião. Se é possível separar 'princípio' de 'opinião da época' sempre que algo envelhece, a doutrina se protege de qualquer erro, e fica difícil saber o que nela seria realmente revelado.",
comentario: "O espírita tem razão sobre a tensão interna (a igualdade espiritual corrói o racismo); o crítico tem razão sobre o problema de método (como distinguir o revelado do cultural?). É um tema delicado em que honestidade histórica fortalece qualquer lado."
},
{
id: "genese", tema: "Ciência", aula: "2-2",
objecao: "A Gênese traz explicações científicas do século XIX que hoje estão superadas. Uma revelação vinda de espíritos superiores não deveria ter errado.",
resposta: "Os espíritos falam a linguagem da época e não vêm substituir a ciência humana, que deve ser conquistada pelo trabalho. O próprio Kardec previu que a doutrina se corrigiria onde a ciência mostrasse erro (A Gênese, I, 55). Os princípios morais e filosóficos permanecem.",
treplica: "Se os espíritos só sabem o que a ciência da época sabe, e erram junto com ela, a hipótese de uma fonte humana explica tudo de modo mais simples. E se a doutrina se corrige sempre que erra, ela nunca arrisca nada; o que sobra são princípios que não podem ser testados.",
comentario: "O debate gira em torno da parcimônia (crítico) e da coerência de uma revelação 'progressiva' (espírita). O argumento espírita é coerente consigo mesmo; o crítico pergunta o que ele perde em poder explicativo."
},
{
id: "graca", tema: "Cristianismo", aula: "8-1",
objecao: "O Espiritismo ensina salvação pelas próprias obras. Isso é orgulho humano e anula a graça de Deus, que é o centro do Evangelho (Efésios 2,8-9).",
resposta: "O espírita não diz que se salva sozinho: Deus dá a vida, as oportunidades, as leis, os espíritos protetores e o tempo necessário. Isso é graça. Mas Deus não faz por nós o que precisamos aprender a fazer, assim como um bom pai não faz a lição do filho. E o próprio Jesus disse que a cada um será dado segundo suas obras (Mateus 16,27).",
treplica: "Chamar de 'graça' as oportunidades que Deus dá muda o sentido da palavra: no Novo Testamento, graça é o perdão imerecido em Cristo, que o ser humano não poderia conquistar. Mateus 16,27 trata do juízo, não do meio de salvação; Paulo é explícito em Romanos 3 e Efésios 2.",
comentario: "É uma divergência teológica central e antiga (lembra o debate de Agostinho com Pelágio). O espírita redefine graça como dom de oportunidades; o evangélico a define como perdão que não se conquista. Reconhecer que estão usando a palavra em sentidos diferentes é o primeiro passo."
},
{
id: "placebo", tema: "Prática", aula: "7-3",
objecao: "O passe e a água fluidificada não têm efeito real: o que as pessoas sentem é efeito placebo e acolhimento.",
resposta: "Mesmo que haja placebo e acolhimento, isso não exclui um efeito espiritual. Há estudos que encontraram benefícios em pacientes que receberam passe. E o Espiritismo nunca propõe o passe como substituto do médico, mas como complemento.",
treplica: "O ponto é justamente separar o efeito espiritual do placebo, o que exige comparação com um 'passe falso' feito por pessoas não médiuns, com os pacientes sem saber qual receberam. Estudos assim são poucos e de qualidade variável. Até lá, a explicação mais econômica é placebo e acolhimento, que já são valiosos.",
comentario: "Os dois lados podem concordar que acolhimento e bem-estar são reais e que o passe não substitui tratamento. A divergência é sobre a causa. O exercício útil é desenhar o teste que distinguiria as hipóteses."
},
{
id: "utilidade", tema: "Método", aula: "4-3",
objecao: "Se os espíritos sabem tanto, por que nunca revelaram a cura de uma doença, uma descoberta científica ou onde está um tesouro escondido?",
resposta: "Os espíritos não vêm fazer o trabalho humano; o progresso exige esforço próprio, e revelar descobertas prontas atrasaria o desenvolvimento intelectual. Além disso, os espíritos que se comunicam com frequência não são necessariamente mais sábios do que eram em vida (O Livro dos Médiuns, cap. XXVI, sobre perguntas que se podem fazer).",
treplica: "A resposta explica qualquer ausência de informação útil, o que é conveniente demais. Se nenhuma comunicação, em 170 anos, trouxe uma informação nova e verificável de valor científico, isso é exatamente o que se esperaria se a fonte fosse a mente dos próprios médiuns.",
comentario: "É uma objeção popular e mais forte do que parece, porque aponta uma previsão: se há fonte externa sábia, esperaríamos algum conhecimento novo. A resposta espírita é coerente com a doutrina, mas o crítico aponta seu caráter protetor. Repare como volta o tema da infalseabilidade."
},
{
id: "superpsi", tema: "Mediunidade", aula: "5-3",
objecao: "Mesmo que um médium obtenha informações impossíveis de saber, isso não prova que vêm dos mortos: poderiam vir da mente dos vivos, por telepatia.",
resposta: "A hipótese superpsi exige uma capacidade telepática ilimitada, capaz de buscar qualquer informação em qualquer mente ou registro, algo que nunca foi observado. Além disso, há casos em que o comunicante exibe habilidades e traços de personalidade do falecido (estilo, humor, propósitos) que vão além de informação. A sobrevivência explica isso de modo mais simples.",
treplica: "A sobrevivência também exige muito: um mecanismo de comunicação com mortos que nunca foi observado de forma independente. E traços de personalidade podem ser imitados por quem conheceu ou estudou o falecido. Nenhuma das duas hipóteses é 'simples'; ambas postulam algo que a ciência atual não reconhece.",
comentario: "Este debate é sofisticado e acontece entre pessoas que já aceitam algum fenômeno anômalo. É útil para entender que 'há algo inexplicável' e 'são os mortos' são duas afirmações diferentes, cada uma precisando da sua evidência."
}
];

/* ---------------- ESTUDOS DE CASO ---------------- */
EXTRAS.casos = [
{
id: "luto", titulo: "A carta do filho", aulas: ["5-1", "10-3"],
situacao: "Marta, 52 anos, perdeu o filho Lucas, de 19, num acidente de moto. Católica não praticante, foi levada por uma amiga a um centro espírita onde, depois de alguns meses, recebeu uma carta psicografada assinada por Lucas. A carta fala do acidente, cita o apelido que só a família usava e pede que ela 'pare de chorar'. Marta diz que voltou a dormir. O irmão de Marta, ateu, acha que ela está sendo enganada.",
angulos: [
["Espírita", "A carta pode ser uma comunicação real; o apelido é um detalhe significativo. O consolo é um dos fins da mediunidade, e o centro não cobrou nada."],
["Cético", "É preciso saber se a amiga ou outras pessoas do centro conheciam o apelido, e o que mais a carta diz (detalhes vagos ou específicos). Pode haver informação obtida por meios normais, sem má-fé."],
["Católico", "A Igreja reza pelos mortos e confia na comunhão dos santos, mas desaconselha buscar comunicação com eles. O consolo de Marta poderia ser acolhido também pela fé na ressurreição."],
["Psicológico", "Cartas de consolo podem ajudar no luto, mas também podem prolongar a busca por contato. O importante é observar se Marta está conseguindo viver o luto."]
],
perguntas: ["Que informações você precisaria para avaliar a carta como evidência?", "O irmão de Marta deveria confrontá-la agora? Por quê?", "É possível respeitar o consolo de Marta sem concordar com a interpretação espírita?"],
comentario: "O caso separa duas perguntas que costumam se misturar: 'a carta é autêntica?' (pergunta de evidência, que exige saber o que o médium podia saber) e 'como agir com Marta?' (pergunta ética). Uma boa análise mostra que o irmão pode ter dúvidas legítimas e, ao mesmo tempo, que o momento e a forma de expressá-las importam muito. Se Marta quiser conversar sobre isso no futuro, os critérios do Módulo 5 ajudam: apelidos podem ser conhecidos por amigos; detalhes que ninguém do centro poderia saber teriam muito mais peso."
},
{
id: "juri", titulo: "Uma carta psicografada no júri", aulas: ["7-2", "9-3"],
situacao: "Num julgamento por homicídio, a defesa apresenta uma carta psicografada atribuída à vítima, que diz que o réu não teve culpa. Casos assim já ocorreram no Brasil (por exemplo, em Goiás, no fim dos anos 1970, com carta atribuída a Chico Xavier, e no Rio Grande do Sul, em 2006). Os jurados são pessoas comuns, de várias religiões.",
angulos: [
["Espírita", "Se a comunicação for autêntica, a vítima é a melhor testemunha. Mas muitos espíritas também se preocupam com o uso judicial, porque o médium pode errar e a doutrina pede cautela."],
["Jurídico", "No júri, há grande liberdade de apresentar provas, e os jurados decidem por convicção íntima. Críticos lembram que o Estado é laico e que uma prova que não pode ser contestada pela outra parte fere o contraditório."],
["Cético", "Não há como verificar a autoria. Uma carta psicografada pode refletir o que o médium sabe ou deseja; aceitá-la como prova abre caminho para cartas a favor da acusação também."],
["Cristão tradicional", "Além da questão jurídica, considera a prática da consulta aos mortos ilegítima."]
],
perguntas: ["O que torna uma prova aceitável num tribunal? A carta cumpre esses critérios?", "Se a carta fosse a favor da acusação, seu raciocínio mudaria?", "Como um espírita cuidadoso, seguindo Kardec, avaliaria esse uso?"],
comentario: "O teste da simetria (pergunta 2) é decisivo: se você aceitaria a carta a favor do réu, deveria aceitá-la também contra ele, o que pode levar alguém à prisão com base num documento não verificável. Muitos juristas, inclusive religiosos, defendem que a carta só poderia ter valor de documento se corroborada por outras provas. Um espírita cuidadoso lembraria que Kardec ensina a desconfiar da identidade dos espíritos e que nenhum médium é infalível."
},
{
id: "crianca", titulo: "A criança que 'lembra'", aulas: ["9-2", "3-3"],
situacao: "Davi, de 4 anos, diz aos pais que 'antes' era piloto de avião, que caiu no mar e que tinha uma filha chamada Ana. Os pais, que não são religiosos, ficam impressionados porque ninguém na família tem ligação com aviação. A avó, espírita, diz que é lembrança de outra vida. Um tio diz que o menino viu algo na TV.",
angulos: [
["Espírita", "Lembranças espontâneas na primeira infância são previstas: o esquecimento ainda não se completou. Vale observar sem estimular nem reprimir."],
["Pesquisador (linha Stevenson)", "O importante é registrar tudo, por escrito e com datas, **antes** de qualquer busca por uma pessoa que corresponda; afirmações específicas e verificáveis são as que importam."],
["Cético", "Crianças dessa idade misturam fantasia e realidade e absorvem informações de desenhos, conversas e vídeos. Depois que os adultos reagem com entusiasmo, a criança tende a repetir e enriquecer a história."],
["Psicólogo do desenvolvimento", "Amigos imaginários e narrativas fantásticas são comuns e saudáveis nessa idade; o cuidado é não transformar a criança em 'caso' nem pressioná-la."]
],
perguntas: ["O que os pais deveriam fazer (e não fazer) se quisessem investigar com seriedade?", "Por que a ordem dos registros (antes ou depois de encontrar uma 'vida anterior') é tão importante?", "Como proteger o bem-estar da criança durante tudo isso?"],
comentario: "O caso ensina o ponto metodológico central do Módulo 9: a força de um caso depende de o registro ter sido feito antes da busca, porque depois a memória de todos se ajusta ao que foi encontrado. Também mostra que céticos e pesquisadores simpáticos podem concordar no procedimento (registrar, não induzir, não divulgar) e no cuidado com a criança, mesmo discordando da interpretação."
},
{
id: "remedio", titulo: "Trocar o remédio pelo passe", aulas: ["5-2", "6-3"],
situacao: "Seu Antônio, 68 anos, diabético e hipertenso, começou a frequentar um centro espírita e diz que vai parar com a insulina porque 'os espíritos estão cuidando' e ele 'se sente curado' depois dos passes. A filha está desesperada. O dirigente do centro não sabe da decisão.",
angulos: [
["Espírita (orientação das federações)", "O tratamento espiritual é complementar, nunca substituto do médico. Kardec e a tradição espírita valorizam a medicina. O dirigente deveria ser informado e orientar Seu Antônio a manter o tratamento."],
["Médico", "Interromper insulina pode levar a uma emergência grave em pouco tempo. A sensação de bem-estar não indica controle da glicose."],
["Cético", "É o exemplo clássico de risco real: o post hoc ('tomei passe e melhorei') leva a decisões perigosas."],
["Familiar", "Confrontar a fé pode gerar resistência; aliar-se ao próprio centro pode ser mais eficaz do que atacá-lo."]
],
perguntas: ["Qual seria a estratégia mais eficaz para a filha: atacar a crença ou buscar aliados dentro dela?", "Que falácia está por trás da decisão de Seu Antônio?", "Respeito à fé alheia tem limites? Quais?"],
comentario: "Este caso mostra quando o respeito não pode virar omissão (Aula 10.3): há risco grave e imediato. A estratégia mais inteligente costuma ser usar a própria doutrina: a orientação espírita oficial é manter o tratamento médico, e o dirigente do centro provavelmente será um aliado. A falácia principal é o post hoc. Uma boa resposta une firmeza sobre o risco e sensibilidade sobre a forma."
},
{
id: "pastor", titulo: "O debate com o pastor", aulas: ["8-2", "10-1"],
situacao: "Numa roda de conversa na faculdade, um pastor e uma estudante espírita debatem. O pastor diz: 'Hebreus 9,27 acaba com a reencarnação, e Deuteronômio proíbe falar com mortos.' A estudante responde: 'A reencarnação estava na Bíblia e foi tirada em 553; e Jesus falou com Moisés e Elias.' A plateia se divide.",
angulos: [
["Avaliação da estudante", "O argumento de 553 é um mito histórico e enfraquece sua posição; o da Transfiguração é interessante, mas vulnerável."],
["Avaliação do pastor", "Seus textos são relevantes, mas ele não reconhece que a estudante não toma a Bíblia como autoridade final, o que faz os versículos não terem o efeito que ele espera."],
["Mediador", "O cerne não é exegético, é sobre autoridade: Bíblia como critério final x razão e revelação espírita."],
["Plateia", "Tende a torcer, não a analisar; frases de efeito ganham mais aplausos que argumentos cuidadosos."]
],
perguntas: ["Qual o argumento mais fraco de cada lado? Por quê?", "Como a estudante poderia reformular sua posição para torná-la mais forte?", "Que pergunta você faria para revelar o cerne do desacordo?"],
comentario: "Uma boa análise aponta o mito de 553 como o ponto mais fraco da estudante e a desconsideração da diferença de autoridade como o ponto cego do pastor. Uma versão mais forte da estudante seria: 'Para mim, a reencarnação não depende da Bíblia, mas da justiça de Deus; a Bíblia tem textos que podem ser lidos nessa direção, embora você os leia de outro modo.' A pergunta que revela o cerne: 'Se a Bíblia não ensinasse claramente nada sobre reencarnação, você mudaria de ideia?'"
},
{
id: "depressao", titulo: "Depressão ou obsessão?", aulas: ["5-2", "4-1"],
situacao: "Júlia, 24 anos, está há meses sem energia, chorando muito e sem conseguir trabalhar. Num centro espírita, ouviu que estaria sofrendo uma 'obsessão espiritual' e começou um tratamento de desobsessão. A mãe quer levá-la a um psiquiatra, mas Júlia tem medo de 'tomar remédio controlado'.",
angulos: [
["Espírita bem informado", "A obsessão pode coexistir com doença, e o tratamento espiritual não dispensa o psiquiatra. Muitos centros encaminham para atendimento médico."],
["Psiquiatra", "Os sintomas descritos sugerem um quadro que precisa de avaliação profissional. A religiosidade pode ser um fator de proteção, se integrada ao tratamento."],
["Cético", "Nomear o sofrimento como 'obsessão' pode atrasar um diagnóstico tratável."],
["Pesquisadores de saúde e espiritualidade", "Estudos (inclusive brasileiros) mostram que religiosidade pode ajudar na saúde mental; o problema está em usá-la como substituto do cuidado clínico."]
],
perguntas: ["Como integrar o apoio espiritual de Júlia com o tratamento médico?", "O medo de Júlia em relação ao remédio deve ser enfrentado como? Com argumentos ou com acolhimento?", "Que papel o centro espírita poderia ter aqui?"],
comentario: "A resposta madura evita dois erros: desprezar a fé de Júlia (o que pode afastá-la de qualquer ajuda) e aceitar a explicação espiritual como suficiente (o que pode atrasar um tratamento eficaz). A integração é possível: muitos espíritas e psiquiatras trabalham em conjunto. O centro poderia ser o aliado que diz a Júlia que buscar o médico é coerente com a doutrina."
},
{
id: "feira", titulo: "A 'prova científica' da reencarnação na feira de ciências", aulas: ["4-3", "9-3"],
situacao: "Pedro, 16 anos, filho de família espírita, quer apresentar na feira de ciências da escola um trabalho chamado 'A ciência prova a reencarnação', com casos de Stevenson e trechos de Kardec. A professora diz que ele pode apresentar o tema, mas não com esse título nem dessa forma.",
angulos: [
["Pedro", "Há pesquisas reais e publicadas; não entende por que o tema seria 'proibido'."],
["Professora", "O problema não é o tema, é a conclusão: os estudos não 'provam'; e um trabalho científico precisa apresentar também as críticas."],
["Espírita", "A doutrina valoriza a ciência; apresentar as pesquisas é legítimo, desde que com honestidade."],
["Cético", "Seria um ótimo trabalho se fosse 'O que as pesquisas sobre memórias de vidas passadas mostram, e quais suas limitações'."]
],
perguntas: ["Como reformular o título e o objetivo para que o trabalho seja cientificamente honesto?", "Que críticas o trabalho deveria incluir?", "Por que a forma de apresentar importa tanto quanto o tema?"],
comentario: "O caso é sobre a diferença entre ciência como **método** e ciência como **rótulo de prestígio** (Módulo 4). Um título como 'Crianças que relatam vidas passadas: o que as pesquisas mostram e o que ainda está em debate' torna o trabalho científico e interessante. Incluir as críticas de Edwards e de antropólogos, e explicar a importância dos registros prévios, mostraria maturidade. A professora não está censurando o tema; está pedindo método."
},
{
id: "paliativo", titulo: "Sedação no fim da vida", aulas: ["6-3"],
situacao: "Dona Lúcia, 85 anos, está em fase terminal de câncer, com dor intensa. A equipe de cuidados paliativos propõe sedação para aliviar o sofrimento nos últimos dias. Um dos filhos, espírita, teme que isso 'abrevie a vida' e 'atrapalhe o desligamento do espírito'. Outro filho, sem religião, acha que a mãe tem direito de não sofrer.",
angulos: [
["Espírita", "Kardec condena abreviar a vida (O Evangelho segundo o Espiritismo, cap. V, item 28), mas manda aliviar o sofrimento. Sedação paliativa bem indicada busca aliviar, não matar, e muitos espíritas a aceitam."],
["Médico paliativista", "Sedação paliativa não é eutanásia: o objetivo é controlar sintomas refratários, e a intenção e a dose são diferentes."],
["Católico", "A Igreja também distingue eutanásia (proibida) de alívio da dor, mesmo que possa ter como efeito secundário encurtar a vida (princípio do duplo efeito)."],
["Ética secular", "A vontade da paciente, se puder ser expressa ou se foi registrada antes, deve ter peso central."]
],
perguntas: ["Qual a diferença entre aliviar o sofrimento e abreviar a vida? Ela é clara aqui?", "Como os princípios espíritas podem apoiar a decisão de sedar?", "Que papel deve ter a vontade da própria Dona Lúcia?"],
comentario: "O caso mostra que a ética espírita contém duas exigências que podem parecer em conflito, não abreviar a vida e aliviar a dor, e que a distinção entre sedação paliativa e eutanásia ajuda a reconciliá-las. Também mostra pontos de encontro com a ética católica (duplo efeito) e com a ética secular (vontade da paciente). Uma boa resposta não decide pela família, mas mostra que as tradições têm recursos para uma decisão compassiva."
},
{
id: "casal", titulo: "Um casal, duas fés", aulas: ["8-3", "10-3"],
situacao: "Renata é católica praticante; Felipe é espírita. Vão ter um filho e discutem: batizar ou não? Levar à missa ou ao centro? Ensinar reencarnação ou ressurreição? As famílias de ambos opinam sem parar.",
angulos: [
["Católico", "O batismo é sacramento importante; para a Igreja, pertencer a ela não é compatível com práticas espíritas."],
["Espírita", "O Espiritismo não tem batismo e não proíbe que o filho seja batizado; muitos espíritas valorizam a liberdade de escolha da criança quando crescer."],
["Mediador", "Há concordâncias amplas (Deus, Jesus como referência moral, oração, caridade) que podem ser a base comum; as diferenças podem ser apresentadas com honestidade."],
["Psicologia familiar", "Crianças lidam bem com diferenças quando os pais as tratam com respeito; o problema é o conflito, não a diversidade."]
],
perguntas: ["Quais pontos em comum podem formar a base da educação religiosa da criança?", "Como apresentar as diferenças sem que um dos pais desqualifique o outro?", "O que o casal deveria combinar sobre a 'interferência' das famílias?"],
comentario: "O caso aplica o Módulo 8: identificar concordâncias reais e reconhecer rupturas sem acusação. Uma solução possível é ensinar à criança o que os dois compartilham e apresentar as diferenças como 'papai acredita assim, mamãe acredita assim', mostrando respeito mútuo. A questão do batismo exige diálogo franco, pois tem peso diferente para cada um: para Renata, é central; para Felipe, não é proibido."
},
{
id: "online", titulo: "O médium das consultas pagas", aulas: ["5-2", "2-3"],
situacao: "Um perfil numa rede social com milhões de seguidores oferece 'consultas mediúnicas' por videochamada, a R$ 300, prometendo mensagens de parentes falecidos e 'limpeza espiritual'. O perfil usa imagens de Kardec e de Chico Xavier. Uma amiga sua, em luto, está pensando em contratar.",
angulos: [
["Espírita", "A mediunidade não deve ser cobrada (O Evangelho segundo o Espiritismo, cap. XXVI). Usar imagens de Kardec para vender consultas contraria a própria doutrina. Federações espíritas costumam alertar contra isso."],
["Cético", "Cobrança, promessa de contato garantido e público em luto são sinais clássicos de exploração; há técnicas de leitura fria e de pesquisa prévia em redes sociais."],
["Consumidor/jurídico", "Promessas de resultado podem configurar prática abusiva ou estelionato, dependendo do caso."],
["Amigo", "A amiga está vulnerável; o mais importante é oferecer apoio e informação sem humilhá-la."]
],
perguntas: ["Que critérios da própria doutrina espírita esse perfil viola?", "Como você conversaria com sua amiga sem atacar a fé dela?", "Por que espíritas e céticos podem ser aliados aqui?"],
comentario: "O caso mostra a utilidade das 'camadas' do Módulo 2: o perfil usa símbolos da codificação, mas contraria seus princípios (gratuidade, cautela com a identidade dos espíritos). Espíritas e céticos têm motivos diferentes para alertar a amiga, mas chegam à mesma conclusão. Uma boa conversa poderia usar justamente o argumento espírita: 'até o Espiritismo diz que mediunidade não se cobra'."
}
];

/* ---------------- GLOSSÁRIO ---------------- */
EXTRAS.glossario = [
["Ad hoc (hipótese)", "Hipótese criada apenas para salvar uma teoria de um resultado contrário, sem apoio independente.", "4-2"],
["Alma", "No Espiritismo, o espírito enquanto está encarnado num corpo (O Livro dos Espíritos, q. 134).", "3-2"],
["Anattā", "Doutrina budista do 'não-eu': não há uma alma ou eu permanente que renasça.", "3-3"],
["Animismo", "Termo usado no meio espírita para fenômenos aparentemente mediúnicos produzidos pela própria alma do médium, sem intervenção de outro espírito.", "5-1"],
["Apocatástase", "Doutrina cristã antiga (Orígenes) da restauração final de todos os seres; base do universalismo cristão.", "6-2"],
["Arrependimento, expiação e reparação", "As três etapas, segundo O Céu e o Inferno, para superar as consequências de uma falta.", "6-2"],
["Caridade", "Para o Espiritismo, benevolência com todos, indulgência com as imperfeições alheias e perdão das ofensas (q. 886).", "6-1"],
["Codificação", "Conjunto das obras de Allan Kardec, consideradas a base da doutrina.", "2-3"],
["Controle universal do ensino dos espíritos", "Critério de Kardec: só é doutrina o que é confirmado por muitos espíritos, por médiuns diferentes, em lugares diferentes, e passa pelo crivo da razão.", "4-2"],
["Criptomnésia", "Lembrança esquecida que volta à consciência sem ser reconhecida como lembrança, parecendo uma ideia nova ou recebida.", "5-3"],
["Desobsessão", "Prática espírita de tratamento da obsessão, com diálogo com o espírito obsessor, prece e orientação moral do obsidiado.", "5-2"],
["Dissociação", "Estado em que funções mentais (memória, identidade, controle motor) operam de modo separado da consciência habitual.", "5-3"],
["Efeito Barnum (ou Forer)", "Tendência a aceitar descrições vagas e gerais como se fossem específicas sobre nós.", "5-3"],
["Efeito ideomotor", "Movimentos musculares involuntários e inconscientes, que explicam fenômenos como mesas girantes e pêndulos.", "1-2"],
["Ectoplasma", "Termo criado por Charles Richet para uma suposta substância que sairia do corpo do médium em fenômenos físicos.", "9-1"],
["Escala espírita", "Classificação dos espíritos por graus de adiantamento moral e intelectual (O Livro dos Espíritos, q. 100 e seguintes).", "2-1"],
["Espírito", "O princípio inteligente individual, que pensa, sente e sobrevive à morte do corpo.", "3-2"],
["Espiritualismo (anglo-americano)", "Movimento iniciado nos EUA em 1848, centrado na comunicação com os mortos, em geral sem reencarnação.", "1-3"],
["Experiência de quase-morte (EQM)", "Relatos de pessoas que estiveram perto da morte, com sensações de paz, saída do corpo, luz e encontros.", "9-2"],
["Expiação vicária", "Doutrina cristã segundo a qual Cristo sofreu e morreu no lugar dos pecadores.", "8-1"],
["Exegese", "Interpretação cuidadosa de um texto, considerando língua, contexto e intenção do autor.", "8-2"],
["Falácia genética", "Erro de julgar uma ideia verdadeira ou falsa pela sua origem.", "1-1"],
["Falseabilidade", "Critério de Karl Popper: uma afirmação científica precisa poder, em princípio, ser mostrada falsa por alguma observação.", "4-3"],
["Fascinação", "Grau de obsessão em que a pessoa é iludida por um espírito e não percebe o engano.", "5-2"],
["Fé raciocinada", "Ideal espírita de uma fé que aceita o exame da razão (O Evangelho segundo o Espiritismo, cap. XIX, item 7).", "4-1"],
["Fluido", "No vocabulário espírita (herdado do magnetismo), substância sutil pela qual espíritos e encarnados agem uns sobre os outros.", "1-3"],
["Ganzfeld", "Tipo de experimento parapsicológico com leve privação sensorial, usado para testar telepatia.", "9-1"],
["Leitura fria (cold reading)", "Técnica de parecer saber coisas sobre alguém usando afirmações genéricas e observando as reações da pessoa.", "5-3"],
["Lei de causa e efeito", "Princípio de que toda ação moral tem consequências naturais para quem a pratica; equivalente espírita aproximado do 'carma'.", "3-4"],
["Lei natural", "Lei moral divina, gravada na consciência, desdobrada em várias leis na Parte 3 de O Livro dos Espíritos.", "6-1"],
["Livre-arbítrio", "Liberdade de pensar e agir, base da responsabilidade moral (q. 843).", "3-4"],
["Magnetismo animal", "Teoria de Mesmer (séc. XVIII) de um fluido vital transmissível, que influenciou o vocabulário e o passe espírita.", "1-3"],
["Médium", "Toda pessoa que sente, em algum grau, a influência dos espíritos; na prática, quem tem essa faculdade de forma ostensiva.", "5-1"],
["Metempsicose", "Transmigração da alma, inclusive para corpos de animais; rejeitada pelo Espiritismo (q. 611-613).", "3-3"],
["Obras complementares", "Livros posteriores a Kardec, muitos psicografados, considerados por muitos espíritas compatíveis com a codificação.", "2-3"],
["Obsessão", "Influência persistente de um espírito sobre uma pessoa; tem graus (simples, fascinação, subjugação).", "5-2"],
["Parcimônia (navalha de Ockham)", "Princípio de preferir a explicação que postula menos entidades, quando explica igualmente bem.", "5-3"],
["Passe", "Prática espírita de transmissão de 'fluidos' pela imposição das mãos, herdeira do passe magnético.", "1-3"],
["Pentateuco kardequiano", "Nome dado às cinco obras principais de Kardec.", "2-2"],
["Perispírito", "Envoltório fluídico do espírito, que o liga ao corpo e lhe dá forma após a morte.", "3-2"],
["Pluralidade dos mundos habitados", "Ideia de que há vida e espíritos encarnados em outros planetas, em diferentes graus de adiantamento (q. 55).", "3-4"],
["Princípio da caridade (interpretativa)", "Regra de debate: interpretar a fala do outro da forma mais razoável possível.", "10-1"],
["Probabilidade prévia", "Grau de plausibilidade que damos a uma hipótese antes de ver os dados; influencia quanto de evidência exigimos.", "9-3"],
["Psicofonia", "Comunicação mediúnica pela fala.", "5-1"],
["Psicografia", "Comunicação mediúnica pela escrita.", "5-1"],
["Reencarnação", "Retorno do espírito a um novo corpo humano, como meio de progresso (q. 166 e seguintes).", "3-3"],
["Reforma íntima", "Trabalho de aperfeiçoamento moral sobre si mesmo, centrado no combate ao egoísmo e ao orgulho.", "6-1"],
["Samsara", "No hinduísmo e no budismo, o ciclo de renascimentos do qual se busca a libertação.", "3-3"],
["Steelman", "Reconstruir o argumento do adversário na sua forma mais forte antes de responder; o oposto do espantalho.", "10-1"],
["Subjugação", "Grau mais grave de obsessão, em que a vontade da pessoa é dominada.", "5-2"],
["Superpsi", "Hipótese de que informações anômalas obtidas por médiuns viriam de capacidades psíquicas dos vivos, não de mortos.", "5-3"],
["Umbral", "Termo das obras de André Luiz para regiões espirituais de sofrimento transitório.", "6-2"]
];

/* ---------------- LINHA DO TEMPO ---------------- */
EXTRAS.linha = [
["1770s", "Mesmer difunde o magnetismo animal em Viena e Paris", "Dele virá o vocabulário dos fluidos e a prática do passe."],
["1784", "Puységur descreve o 'sonambulismo magnético'", "Estados de transe passam a ser associados a percepções extraordinárias."],
["1804", "Nasce em Lyon Hippolyte Léon Denizard Rivail", "O futuro Allan Kardec terá formação pedagógica, que marca seu método de perguntas."],
["1848", "Fenômenos de Hydesville (EUA) com as irmãs Fox", "Marco inicial do espiritualismo moderno, que se espalha pela América e pela Europa."],
["1853", "Moda das mesas girantes na Europa; Faraday testa e propõe causa muscular", "O mesmo fenômeno recebe, ao mesmo tempo, leituras espirituais e científicas."],
["1855", "Rivail começa a frequentar sessões em Paris", "A moda de salão vira objeto de investigação sistemática."],
["1857", "Publicação de O Livro dos Espíritos (1ª ed., 501 questões)", "Nasce o Espiritismo como doutrina."],
["1858", "Fundação da Sociedade Parisiense de Estudos Espíritas e da Revista Espírita", "Kardec ganha um laboratório e um canal de comunicação com os leitores."],
["1859", "Publicação de O que é o Espiritismo; Darwin publica A Origem das Espécies", "No mesmo ano, duas visões muito diferentes sobre origem e progresso."],
["1860", "2ª edição de O Livro dos Espíritos (1.019 questões)", "A obra de base é amplamente revista: a doutrina se vê como trabalho em andamento."],
["1861", "O Livro dos Médiuns; auto de fé de Barcelona", "Manual da prática mediúnica e, no mesmo ano, livros espíritas queimados em praça pública por ordem eclesiástica na Espanha."],
["1864", "O Evangelho segundo o Espiritismo", "A face moral e cristã ganha centralidade; será a obra mais lida no Brasil."],
["1865", "O Céu e o Inferno; primeiro grupo espírita no Brasil (Salvador)", "Crítica às penas eternas e chegada organizada da doutrina ao país."],
["1866", "Roustaing publica Os Quatro Evangelhos", "Origem de uma divergência que marcará o movimento brasileiro."],
["1868", "A Gênese", "Tentativa de harmonizar a doutrina com a ciência e reinterpretar os milagres."],
["1869", "Morte de Kardec; primeiro periódico espírita brasileiro", "Fim da codificação e início da vida da doutrina sem o seu organizador."],
["1882", "Fundação da Society for Psychical Research (Londres)", "Início da investigação acadêmica sistemática dos fenômenos."],
["1884", "Fundação da Federação Espírita Brasileira", "O Espiritismo brasileiro ganha uma instituição nacional."],
["1888", "Margaret Fox declara que as pancadas eram fraude (depois se retrata)", "Episódio usado até hoje nos debates sobre a origem do espiritualismo."],
["1890", "Código Penal criminaliza a 'prática do espiritismo'", "A perseguição molda a forma religiosa e assistencial do Espiritismo brasileiro."],
["1900", "Flournoy publica o caso Hélène Smith; morte de Bezerra de Menezes", "A psicologia mostra a força da criptomnésia; o movimento brasileiro perde seu grande líder."],
["1932", "Chico Xavier publica Parnaso de Além-Túmulo", "Início da trajetória do médium mais influente do Brasil."],
["1944", "Nosso Lar (André Luiz); processo da família de Humberto de Campos", "Imagens detalhadas do mundo espiritual entram na cultura; a Justiça se declara incompetente sobre autoria espiritual."],
["1966", "Ian Stevenson publica Twenty Cases Suggestive of Reincarnation", "Início da pesquisa acadêmica sistemática sobre memórias de vidas passadas."],
["2001", "Estudo de van Lommel sobre EQMs na revista The Lancet", "Experiências de quase-morte entram em periódicos médicos de primeira linha."],
["2002", "Morte de Chico Xavier", "Fim de uma era do Espiritismo popular brasileiro."],
["2011", "Experimentos de Daryl Bem sobre 'precognição' e falhas de replicação", "Ajudam a desencadear a crise de replicação e práticas como o pré-registro."],
["2025", "IBGE divulga dados do Censo 2022: espíritas são 1,8%; morre Divaldo Franco", "Leve queda numérica e perda de outra grande liderança, num país cada vez mais plural religiosamente."]
];

/* ---------------- BIBLIOGRAFIA ---------------- */
EXTRAS.bibliografia = [
{ grupo: "Fontes primárias (Kardec)", itens: [
["Allan Kardec, O Livro dos Espíritos (1857/1860)", "A obra-base. Ajuda a entender a estrutura lógica do sistema: Deus, espíritos, moral e destino. Leia as questões junto com os comentários de Kardec, distinguindo as duas vozes."],
["Allan Kardec, O Livro dos Médiuns (1861)", "Mostra o lado prático e, sobretudo, os critérios internos de discernimento: identidade, obsessão, contradições."],
["Allan Kardec, O Evangelho segundo o Espiritismo (1864)", "Essencial para entender a ética espírita e a relação com o cristianismo; é a obra que mais moldou o Espiritismo brasileiro."],
["Allan Kardec, O Céu e o Inferno (1865)", "A crítica às penas eternas e o 'código penal da vida futura'; base da Aula 6.2."],
["Allan Kardec, A Gênese (1868)", "Revela como Kardec pensava a relação com a ciência e os milagres; útil para ver o que envelheceu."],
["Allan Kardec, O que é o Espiritismo (1859)", "Introdução em forma de diálogo com críticos; ótima para ver como o próprio Kardec respondia às objeções."],
["Allan Kardec, Revista Espírita (1858-1869)", "O 'laboratório' de Kardec: casos, polêmicas, revisões. Permite ver a doutrina em formação."]
]},
{ grupo: "Obras espíritas posteriores", itens: [
["Léon Denis, Depois da Morte (1890)", "Exemplo do Espiritismo francês pós-Kardec, mais filosófico e literário."],
["Francisco C. Xavier (André Luiz), Nosso Lar (1944)", "Para entender a 'camada 2' e as imagens do mundo espiritual na cultura brasileira."],
["J.-B. Roustaing, Os Quatro Evangelhos (1866)", "Fonte da controvérsia sobre o 'corpo fluídico' de Jesus; útil para entender divisões internas."],
["Simoni Privato Goidanich, O Legado de Allan Kardec (2018)", "Defende a tese de adulteração da 5ª edição de A Gênese; bom exemplo de debate de fontes dentro do movimento."]
]},
{ grupo: "Estudos acadêmicos (história e ciências sociais)", itens: [
["Lynn L. Sharp, Secular Spirituality: Reincarnation and Spiritism in Nineteenth-Century France (2006)", "Contexto histórico francês; mostra o Espiritismo como parte dos debates sobre progresso e religião."],
["John Warne Monroe, Laboratories of Faith (2008)", "Como os franceses do século XIX tentaram unir ciência e fé em práticas como o Espiritismo."],
["Cândido Procópio Ferreira de Camargo, Kardecismo e Umbanda (1961)", "Clássico da sociologia brasileira; propõe o 'contínuo mediúnico'."],
["Emerson Giumbelli, O cuidado dos mortos (1997)", "A repressão legal e a formação do campo religioso brasileiro."],
["Sandra Jacqueline Stoll, Espiritismo à brasileira (2003)", "Como Chico Xavier e outros transformaram o Espiritismo no Brasil."],
["Bernardo Lewgoy, O grande mediador (2004)", "Chico Xavier como mediador entre cultura letrada e religiosidade popular."],
["IBGE, Censo Demográfico 2022: Religiões (2025)", "Os dados oficiais mais recentes sobre religião no Brasil."]
]},
{ grupo: "Pesquisa sobre os fenômenos", itens: [
["Ian Stevenson, Twenty Cases Suggestive of Reincarnation (1966)", "O ponto de partida da pesquisa sobre memórias de vidas passadas; leia atento ao método e às limitações."],
["Jim B. Tucker, Life Before Life (2005)", "Síntese acessível da pesquisa da Universidade da Virgínia."],
["Alexander Moreira-Almeida e colaboradores, artigos sobre mediunidade e saúde mental (2007-2014)", "Pesquisa brasileira com métodos acadêmicos, incluindo o estudo das cartas de Chico Xavier."],
["J. F. Peres et al., Neuroimaging during trance state, PLoS ONE (2012)", "Estudo de neuroimagem da psicografia; mostra o que a técnica pode e o que não pode dizer."],
["P. van Lommel et al., The Lancet (2001)", "Estudo prospectivo de EQMs em sobreviventes de parada cardíaca."]
]},
{ grupo: "Críticas e ferramentas de pensamento", itens: [
["Théodore Flournoy, Des Indes à la planète Mars (1900)", "Clássico que mostra como a mente cria personalidades e narrativas mediúnicas sem fraude."],
["Paul Edwards, Reincarnation: A Critical Examination (1996)", "A crítica filosófica mais completa à reencarnação e aos casos de Stevenson."],
["Carl Sagan, O mundo assombrado pelos demônios (1995)", "Ferramentas de pensamento cético, com tom respeitoso; inclui o 'kit de detecção de mentiras'."],
["Karl Popper, A lógica da pesquisa científica (1934)", "A origem do critério de falseabilidade."],
["Daniel Dennett, Bombas de intuição (2013)", "Inclui as regras de Rapoport para criticar bem; útil para a Oficina de debate."],
["C. S. Lewis, O Grande Abismo (1945)", "A melhor apresentação literária da visão cristã do inferno como escolha livre; essencial para o steelman da objeção cristã."],
["Catecismo da Igreja Católica (1992)", "Para conhecer com precisão as posições católicas citadas (§ 1013, 1030-1037, 2116-2117)."]
]}
];

/* ---------------- VÍDEOS (YouTube, em português) ---------------- */
EXTRAS.videos = {
 "1-1": [
  [
   "oeClzJ-WKzU",
   "Espiritismo: toda a história em 20 minutos"
  ]
 ],
 "1-2": [
  [
   "g9Wg4ejYtqE",
   "As irmãs Fox e as mesas girantes (visão espírita)"
  ],
  [
   "BCgK68dgPpU",
   "O truque das mesas girantes (visão crítica)"
  ]
 ],
 "1-3": [
  [
   "MuCZUR6BWkI",
   "Mesmer: magnetismo animal e Espiritismo (visão espírita)"
  ]
 ],
 "2-1": [
  [
   "-Hj3sTfTe3Q",
   "Estudando O Livro dos Espíritos: introdução"
  ]
 ],
 "2-2": [
  [
   "p4-djsUjDo0",
   "Allan Kardec e a codificação do Espiritismo"
  ]
 ],
 "2-3": [
  [
   "HX-kRUjI4fM",
   "O primeiro grande cisma: Kardec e Roustaing"
  ],
  [
   "857n3Xl-pCE",
   "A Gênese e o corpo fluídico de Jesus, com Simoni Privato"
  ]
 ],
 "3-1": [
  [
   "8ZLegdj_fyk",
   "O Livro dos Espíritos: Deus e as causas primeiras"
  ]
 ],
 "3-2": [
  [
   "ugM6ddm8NEo",
   "Estudando O Livro dos Espíritos: perispírito"
  ]
 ],
 "3-3": [
  [
   "0kZwfX0DGdc",
   "Estudando O Livro dos Espíritos: a reencarnação"
  ]
 ],
 "3-4": [
  [
   "gKodtBAKcQg",
   "Estudando O Livro dos Espíritos: livre-arbítrio"
  ]
 ],
 "4-1": [
  [
   "UJBkCx9PhBA",
   "O Espiritismo é uma religião para Kardec?"
  ],
  [
   "YViXNhn4c2k",
   "O Espiritismo e seu tríplice aspecto"
  ]
 ],
 "4-2": [
  [
   "lc0uyC9G1o8",
   "O método de Allan Kardec: o controle universal"
  ]
 ],
 "4-3": [
  [
   "N0C1LkaXWcs",
   "Falseabilidade em Karl Popper (Brasil Escola)"
  ],
  [
   "udz_-2oQxCU",
   "O que é ciência? Popper e o falseabilismo"
  ]
 ],
 "5-1": [
  [
   "42o6vXsG8-Y",
   "O papel dos médiuns nas comunicações"
  ],
  [
   "TIqIbpjj20M",
   "Os tipos de mediunidade segundo Kardec"
  ]
 ],
 "5-2": [
  [
   "ezH0yA2_kOc",
   "Estudando O Livro dos Médiuns: obsessão"
  ]
 ],
 "5-3": [
  [
   "-wL3VlnSQws",
   "O que é leitura fria"
  ]
 ],
 "6-1": [
  [
   "Da-5HmAkM4w",
   "Caridade e amor ao próximo em O Livro dos Espíritos"
  ]
 ],
 "6-2": [
  [
   "u1kxT8RKOrU",
   "Estudando O Céu e o Inferno: penas eternas"
  ],
  [
   "_x--eoi04KI",
   "Código penal da vida futura"
  ]
 ],
 "6-3": [
  [
   "K8nOUn4XG04",
   "Bioética e Espiritismo (visão espírita)"
  ]
 ],
 "7-1": [
  [
   "SZ03S-GQoZ4",
   "Bezerra de Menezes, com o historiador Luciano Klein"
  ],
  [
   "Ig5gf_hFP3c",
   "Espiritismo no Brasil: origem e expansão"
  ]
 ],
 "7-2": [
  [
   "8JD3wmC2ABU",
   "Chico Xavier no Pinga-Fogo, 1971 (completo)"
  ]
 ],
 "7-3": [
  [
   "H8_WVoVhOa8",
   "Análise do Censo 2022: religiões no Brasil"
  ]
 ],
 "8-1": [
  [
   "PRrSPgeylQM",
   "Jesus: modelo e guia, com Artur Valadares"
  ]
 ],
 "8-2": [
  [
   "BD276wm66SU",
   "Vidas passadas e reencarnação na Bíblia"
  ]
 ],
 "8-3": [
  [
   "Xb_x5DCJdRw",
   "É possível ser católico e espírita? (visão católica)"
  ],
  [
   "VPFMo4scIQM",
   "Reencarnação e fé cristã (visão católica)"
  ]
 ],
 "9-1": [
  [
   "kiDS2mCZetc",
   "Pesquisa científica em mediunidade: hipóteses explicativas"
  ]
 ],
 "9-2": [
  [
   "GFHz6Koh0vU",
   "Casos estudados por Ian Stevenson (visão favorável)"
  ]
 ],
 "9-3": [
  [
   "QZcngEC8CHY",
   "Mediunidade e relação mente-cérebro: evidências"
  ],
  [
   "vTAXVGwGfQg",
   "Mediunidade e genética: pesquisadores explicam"
  ]
 ],
 "10-1": [
  [
   "iGmM-BnTABU",
   "Falácia do espantalho e ad hominem"
  ]
 ],
 "10-2": [
  [
   "-sDqMP3zZeU",
   "Falácia do espantalho, introdução à lógica"
  ]
 ],
 "10-3": [
  [
   "V1VzT4FoOrk",
   "Morte e luto: como ajudar alguém (psicóloga)"
  ]
 ]
};
