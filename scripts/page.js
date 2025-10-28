//=========================================
// File name: page_NNNNN.js
//-----------------------------------------
// Project : QuizFaber 4.1.9
// Licence : GNU General Public License v3.0
// Author  : Luca Galli
// Email   : info@quizfaber.com
//-----------------------------------------
// Script for NNNNN-th question
//=========================================

var allInitQuestionFunctions = new Array (
    InitQuestion1,
    InitQuestion2,
    InitQuestion3,
    InitQuestion4,
    InitQuestion5,
    InitQuestion6,
);



$(document).ready(function ()
{
	const questionIndex = 0;
	const questionTime = 0;

	PageLoad(questionIndex, questionTime);

	
});

$(window).on("beforeunload", function ()
{
	PageUnload();
	window.scrollTo(0, 0);
});

$(window).on("scroll", function ()
{
	PageOnScroll();
});


/* Code generated function */
function InitQuestion1()
{
    const type = QMAKE_OPENANS;
    const questionIndex = 0;
    var weight = DecodeNumber('lphJRCr0sLU=', 475, 0, 99999);
    var numOfAnswers = 0;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('R/oJgKKM3/Y=', 475, -1000, 1000),DecodeDecimal('kQQfZ0nqTsA=', 475, -1000, 1000),DecodeDecimal('kQQfZ0nqTsA=', 475, -1000, 1000));
    question.num = 1;
    question.answers.length = 0;
    question.shortTextQuestion = "Transcribe into English ";
    var comment = $('#comment' + questionIndex).val();
    var answer = new Answer(0,0,1,0,comment);
    question.answers.push(answer);
    return question;

}
/* Code generated function */
function InitQuestion2()
{
    var choice, valuation;
    const type = QMAKE_FILLGAP;
    const questionIndex = 1;
    var weight = DecodeNumber('qulMXWheDUI=', 321, 0, 99999);
    var numOfAnswers = 14;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('MuW1nE9vIzQ=', 321, -1000, 1000),DecodeDecimal('aynSC5vxVeA=', 321, -1000, 1000),DecodeDecimal('aynSC5vxVeA=', 321, -1000, 1000));
    question.num = 2;
    question.answers.length = 0;
    question.shortTextQuestion = "Fill in the gaps with the missing words or phrases.";
    question.noChoice = false;
    choice = $('#idGap2_0').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('KzJDDBR7LFQ='));
    var answer0 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer0);
    choice = $('#idGap2_1').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('mKSXw9yRwCo='));
    var answer1 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer1);
    choice = $('#idGap2_2').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('J9lLDgJD9YA='));
    valuation[1] = unescape(DecodeString('146Ac1lkQf8='));
    var answer2 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer2);
    choice = $('#idGap2_3').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('sM5OThT4/qM='));
    var answer3 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer3);
    choice = $('#idGap2_4').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('J9lLDgJD9YA='));
    valuation[1] = unescape(DecodeString('146Ac1lkQf8='));
    var answer4 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer4);
    choice = $('#idGap2_5').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('m7GyFKHwoYU='));
    var answer5 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer5);
    choice = $('#idGap2_6').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('EZMBSNgMU5k='));
    var answer6 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer6);
    choice = $('#idGap2_7').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('7qX0UqHSTpU='));
    valuation[1] = unescape(DecodeString('kldDLe6y61Q='));
    var answer7 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer7);
    choice = $('#idGap2_8').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('JvGT8tJFLUU='));
    valuation[1] = unescape(DecodeString('NG37G8Cr9NhRvI35g+YqgQ=='));
    var answer8 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer8);
    choice = $('#idGap2_9').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('lkyJZQZMiZGUGPgN'));
    valuation[1] = unescape(DecodeString('81AxZPx9T1k='));
    var answer9 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer9);
    choice = $('#idGap2_10').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('zghFHoQUz5w='));
    var answer10 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer10);
    choice = $('#idGap2_11').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('lkyJZQZMiZGUGPgN'));
    valuation[1] = unescape(DecodeString('81AxZPx9T1k='));
    var answer11 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer11);
    choice = $('#idGap2_12').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('hhzCD+qqzwk='));
    valuation[1] = unescape(DecodeString('d3iUY29Sqcc='));
    var answer12 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer12);
    choice = $('#idGap2_13').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('AmeSD4oz/+DWbj4PZ49M+w=='));
    valuation[1] = unescape(DecodeString('ZxxY9yJeN23ORvavLg2zPHdaTs9W/Oev'));
    var answer13 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer13);
    return question;

}
/* Code generated function */
function InitQuestion3()
{
    var choice, valuation;
    const type = QMAKE_FILLGAP;
    const questionIndex = 2;
    var weight = DecodeNumber('cYBxoC3Qi+o=', 690, 0, 99999);
    var numOfAnswers = 24;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('z4XxcsD3bW0=', 690, -1000, 1000),DecodeDecimal('g7cp4ug4E0g=', 690, -1000, 1000),DecodeDecimal('g7cp4ug4E0g=', 690, -1000, 1000));
    question.num = 3;
    question.answers.length = 0;
    question.shortTextQuestion = "Complete the sentences with the correct form of the verb in brackets. Use present simple or present continuous, and apply other grammar rules when necessary.";
    question.noChoice = false;
    choice = $('#idGap3_0').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('AvolyLY853M='));
    var answer0 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer0);
    choice = $('#idGap3_1').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('K18AKdkbIQi+fgVNBSBp5w=='));
    valuation[1] = unescape(DecodeString('jNlUT3+CINc4Nt98'));
    var answer1 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer1);
    choice = $('#idGap3_2').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('J0qifUK1GJD78Jo2'));
    var answer2 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer2);
    choice = $('#idGap3_3').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('h1TuVhkRge0='));
    var answer3 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer3);
    choice = $('#idGap3_4').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('fmENZ1gC44P1M7nq'));
    var answer4 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer4);
    choice = $('#idGap3_5').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('UQoCVeflfgU='));
    var answer5 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer5);
    choice = $('#idGap3_6').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('bm34hZ8HJ3E+nni7ws+XXQ=='));
    valuation[1] = unescape(DecodeString('WO6dWksyojSm59WSMmWn4g=='));
    var answer6 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer6);
    choice = $('#idGap3_7').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('gieEDLJT53orOnxA'));
    var answer7 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer7);
    choice = $('#idGap3_8').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('c4n3AJsRJglMDaCwHcI9Fw=='));
    var answer8 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer8);
    choice = $('#idGap3_9').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('IRtvU/aZqkI='));
    var answer9 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer9);
    choice = $('#idGap3_10').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('d1l+lywL0jx4unlP'));
    valuation[1] = unescape(DecodeString('aBTccsq8NQDIWqH+'));
    var answer10 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer10);
    choice = $('#idGap3_11').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('3d2Gdas6z8I='));
    var answer11 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer11);
    choice = $('#idGap3_12').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('GSzbQT13yNEqSOGC'));
    var answer12 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer12);
    choice = $('#idGap3_13').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('VIlKAPxdycy3r8bdJLSAsrSr2YqoR1kr'));
    var answer13 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer13);
    choice = $('#idGap3_14').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('/4ZuZVzoIh0='));
    valuation[1] = unescape(DecodeString('J9lLDgJD9YA='));
    var answer14 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer14);
    choice = $('#idGap3_15').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('w8JYUxpMFEs='));
    var answer15 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer15);
    choice = $('#idGap3_16').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('CcnCtajuz52dc3sL'));
    var answer16 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer16);
    choice = $('#idGap3_17').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('EFXkhN66k7I='));
    var answer17 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer17);
    choice = $('#idGap3_18').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('vKFnh/tTKMhz/ZFc'));
    var answer18 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer18);
    choice = $('#idGap3_19').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('J9Yw8lN/6yVOtRoI'));
    var answer19 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer19);
    choice = $('#idGap3_20').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('PHSDDB8+ZljFhNvC'));
    var answer20 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer20);
    choice = $('#idGap3_21').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('IH2i2JDG4otTf1vb'));
    var answer21 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer21);
    choice = $('#idGap3_22').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('NH6LqcoZCGY='));
    valuation[1] = unescape(DecodeString('MRjwGaIDrO8='));
    var answer22 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer22);
    choice = $('#idGap3_23').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('vDRJa7YLNSc='));
    var answer23 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer23);
    return question;

}
/* Code generated function */
function InitQuestion4()
{
    var choice, valuation;
    const type = QMAKE_FILLGAP;
    const questionIndex = 3;
    var weight = DecodeNumber('Xcu5VbAJT/I=', 700, 0, 99999);
    var numOfAnswers = 26;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('MUzk47gaPz4=', 59, -1000, 1000),DecodeDecimal('lBsJJ01X1gE=', 59, -1000, 1000),DecodeDecimal('lBsJJ01X1gE=', 59, -1000, 1000));
    question.num = 4;
    question.answers.length = 0;
    question.shortTextQuestion = "Complete the sentences with one suitable word from the vocabulary list.(Daily routine, free-time activities, clothes, adjectives, phrasal verbs for clothes, shops, etc.)";
    question.noChoice = false;
    choice = $('#idGap4_0').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('SRVJU1Ix/2M='));
    var answer0 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer0);
    choice = $('#idGap4_1').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('fIpypct/k80='));
    var answer1 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer1);
    choice = $('#idGap4_2').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('hPLyI6vusOY='));
    var answer2 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer2);
    choice = $('#idGap4_3').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('0c4dFFu2zIQ='));
    var answer3 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer3);
    choice = $('#idGap4_4').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('/c75czHUeM8='));
    var answer4 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer4);
    choice = $('#idGap4_5').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('ptN1BYrkBT0='));
    var answer5 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer5);
    choice = $('#idGap4_6').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('oBWGhbixDvc='));
    var answer6 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer6);
    choice = $('#idGap4_7').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('wswcID8qSOU='));
    var answer7 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer7);
    choice = $('#idGap4_8').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('4jL5Af0x/D0='));
    var answer8 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer8);
    choice = $('#idGap4_9').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('uTlZbtSSAbs='));
    valuation[1] = unescape(DecodeString('y0pFbxi0cSU='));
    var answer9 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer9);
    choice = $('#idGap4_10').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('M2VAHRi4JwM='));
    valuation[1] = unescape(DecodeString('/wFSxeooTE8='));
    var answer10 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer10);
    choice = $('#idGap4_11').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('5+HGIIjXOY8='));
    var answer11 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer11);
    choice = $('#idGap4_12').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('RvUzD0I9gJ4='));
    var answer12 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer12);
    choice = $('#idGap4_13').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('piZKyvA5O9M='));
    var answer13 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer13);
    choice = $('#idGap4_14').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('OON0Qz+Paic='));
    var answer14 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer14);
    choice = $('#idGap4_15').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('JQVvdX0vOKg='));
    var answer15 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer15);
    choice = $('#idGap4_16').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('pesLee4w5i4='));
    var answer16 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer16);
    choice = $('#idGap4_17').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('DGo35yV/3Dg='));
    valuation[1] = unescape(DecodeString('3yS6k2qnTeI='));
    var answer17 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer17);
    choice = $('#idGap4_18').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('+AMsoSZEy5MiwTPS4k3Mfw=='));
    var answer18 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer18);
    choice = $('#idGap4_19').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('T0iqE2S64d0='));
    valuation[1] = unescape(DecodeString('3q8KbWYEOplilWKQ'));
    var answer19 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer19);
    choice = $('#idGap4_20').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('hwoEMzEIMgs='));
    var answer20 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer20);
    choice = $('#idGap4_21').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('ouDtRpvPQ+8='));
    valuation[1] = unescape(DecodeString('dKRSrUzdqNA='));
    var answer21 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer21);
    choice = $('#idGap4_22').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('4M/nnA6iDSY='));
    var answer22 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer22);
    choice = $('#idGap4_23').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('oxU1GMX9YLk='));
    var answer23 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer23);
    choice = $('#idGap4_24').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('bUNr7CPPdR4='));
    var answer24 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer24);
    choice = $('#idGap4_25').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('eGbl60Qdf8w='));
    valuation[1] = unescape(DecodeString('ogDcnfuEjJE='));
    var answer25 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer25);
    return question;

}
/* Code generated function */
function InitQuestion5()
{
    var choice, valuation;
    const type = QMAKE_FILLGAP;
    const questionIndex = 4;
    var weight = DecodeNumber('XfG3kbmyVbY=', 69, 0, 99999);
    var numOfAnswers = 26;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('D4rIWlCtA3Y=', 69, -1000, 1000),DecodeDecimal('J13/MyAQdXc=', 69, -1000, 1000),DecodeDecimal('J13/MyAQdXc=', 69, -1000, 1000));
    question.num = 5;
    question.answers.length = 0;
    question.shortTextQuestion = "My Typical Day";
    question.noChoice = false;
    choice = $('#idGap5_0').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('myh4EBNj1ic='));
    var answer0 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer0);
    choice = $('#idGap5_1').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('h1TuVhkRge0='));
    var answer1 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer1);
    choice = $('#idGap5_2').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('SRVJU1Ix/2M='));
    var answer2 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer2);
    choice = $('#idGap5_3').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('8r4xyLGjxvQ='));
    var answer3 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer3);
    choice = $('#idGap5_4').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('7luYrWkoanGL59Qo'));
    valuation[1] = unescape(DecodeString('CAZe+btkpTI='));
    var answer4 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer4);
    choice = $('#idGap5_5').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('lBa2a5yJNzA='));
    var answer5 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer5);
    choice = $('#idGap5_6').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('4M/nnA6iDSY='));
    var answer6 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer6);
    choice = $('#idGap5_7').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('Nn8X7KtOcpU='));
    var answer7 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer7);
    choice = $('#idGap5_8').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('fIpypct/k80='));
    var answer8 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer8);
    choice = $('#idGap5_9').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('bTg30AYpTJ0='));
    var answer9 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer9);
    choice = $('#idGap5_10').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('nImiNoHYBqA='));
    valuation[1] = unescape(DecodeString('XhQq+TCq4Rc='));
    var answer10 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer10);
    choice = $('#idGap5_11').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('RQm+mNbmLfA='));
    var answer11 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer11);
    choice = $('#idGap5_12').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('6lrP7O0ypp4='));
    var answer12 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer12);
    choice = $('#idGap5_13').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('lMOYGamreGjuejuz'));
    valuation[1] = unescape(DecodeString('0Haw3TIFMPkOrZK/'));
    var answer13 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer13);
    choice = $('#idGap5_14').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('aCDcgXZeCdg='));
    var answer14 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer14);
    choice = $('#idGap5_15').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('f0dwQ7OOwXw='));
    var answer15 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer15);
    choice = $('#idGap5_16').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('GSzbQT13yNEqSOGC'));
    var answer16 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer16);
    choice = $('#idGap5_17').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('RGD8xCjuH3E='));
    var answer17 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer17);
    choice = $('#idGap5_18').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('RGD8xCjuH3E='));
    var answer18 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer18);
    choice = $('#idGap5_19').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('4SXrOi7Xr/A='));
    var answer19 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer19);
    choice = $('#idGap5_20').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('RvUzD0I9gJ4='));
    var answer20 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer20);
    choice = $('#idGap5_21').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('+Y48GXylwno='));
    var answer21 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer21);
    choice = $('#idGap5_22').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('lK1rvBaOgFg='));
    var answer22 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer22);
    choice = $('#idGap5_23').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('0c4dFFu2zIQ='));
    var answer23 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer23);
    choice = $('#idGap5_24').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('Xzw7xRa2/uU='));
    var answer24 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer24);
    choice = $('#idGap5_25').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('GmE9t1Fwsy4='));
    var answer25 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer25);
    return question;

}
/* Code generated function */
function InitQuestion6()
{
    const type = QMAKE_OPENANS;
    const questionIndex = 5;
    var weight = DecodeNumber('/2I+qHrXwes=', 915, 0, 99999);
    var numOfAnswers = 0;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('/2I+qHrXwes=', 915, -1000, 1000),DecodeDecimal('q8JKeCziUvM=', 915, -1000, 1000),DecodeDecimal('q8JKeCziUvM=', 915, -1000, 1000));
    question.num = 6;
    question.answers.length = 0;
    question.shortTextQuestion = "Choose five phrasal verbs or expressions about clothes (e.g. put on, take off, try on, fit like a glove, be dressed to kill) and write your own sentences or a short text using them correctly. (2 Points each sentence)";
    var comment = $('#comment' + questionIndex).val();
    var answer = new Answer(0,0,1,0,comment);
    question.answers.push(answer);
    return question;

}


/* Code generated function */
function ClearQuestion1()
{
    const questionIndex = 0;
    ClearOpenAns(questionIndex);

}
/* Code generated function */
function ClearQuestion2()
{
    ClearFillTheGap(2,0);
    ClearFillTheGap(2,1);
    ClearFillTheGap(2,2);
    ClearFillTheGap(2,3);
    ClearFillTheGap(2,4);
    ClearFillTheGap(2,5);
    ClearFillTheGap(2,6);
    ClearFillTheGap(2,7);
    ClearFillTheGap(2,8);
    ClearFillTheGap(2,9);
    ClearFillTheGap(2,10);
    ClearFillTheGap(2,11);
    ClearFillTheGap(2,12);
    ClearFillTheGap(2,13);

}
/* Code generated function */
function ClearQuestion3()
{
    ClearFillTheGap(3,0);
    ClearFillTheGap(3,1);
    ClearFillTheGap(3,2);
    ClearFillTheGap(3,3);
    ClearFillTheGap(3,4);
    ClearFillTheGap(3,5);
    ClearFillTheGap(3,6);
    ClearFillTheGap(3,7);
    ClearFillTheGap(3,8);
    ClearFillTheGap(3,9);
    ClearFillTheGap(3,10);
    ClearFillTheGap(3,11);
    ClearFillTheGap(3,12);
    ClearFillTheGap(3,13);
    ClearFillTheGap(3,14);
    ClearFillTheGap(3,15);
    ClearFillTheGap(3,16);
    ClearFillTheGap(3,17);
    ClearFillTheGap(3,18);
    ClearFillTheGap(3,19);
    ClearFillTheGap(3,20);
    ClearFillTheGap(3,21);
    ClearFillTheGap(3,22);
    ClearFillTheGap(3,23);

}
/* Code generated function */
function ClearQuestion4()
{
    ClearFillTheGap(4,0);
    ClearFillTheGap(4,1);
    ClearFillTheGap(4,2);
    ClearFillTheGap(4,3);
    ClearFillTheGap(4,4);
    ClearFillTheGap(4,5);
    ClearFillTheGap(4,6);
    ClearFillTheGap(4,7);
    ClearFillTheGap(4,8);
    ClearFillTheGap(4,9);
    ClearFillTheGap(4,10);
    ClearFillTheGap(4,11);
    ClearFillTheGap(4,12);
    ClearFillTheGap(4,13);
    ClearFillTheGap(4,14);
    ClearFillTheGap(4,15);
    ClearFillTheGap(4,16);
    ClearFillTheGap(4,17);
    ClearFillTheGap(4,18);
    ClearFillTheGap(4,19);
    ClearFillTheGap(4,20);
    ClearFillTheGap(4,21);
    ClearFillTheGap(4,22);
    ClearFillTheGap(4,23);
    ClearFillTheGap(4,24);
    ClearFillTheGap(4,25);

}
/* Code generated function */
function ClearQuestion5()
{
    ClearFillTheGap(5,0);
    ClearFillTheGap(5,1);
    ClearFillTheGap(5,2);
    ClearFillTheGap(5,3);
    ClearFillTheGap(5,4);
    ClearFillTheGap(5,5);
    ClearFillTheGap(5,6);
    ClearFillTheGap(5,7);
    ClearFillTheGap(5,8);
    ClearFillTheGap(5,9);
    ClearFillTheGap(5,10);
    ClearFillTheGap(5,11);
    ClearFillTheGap(5,12);
    ClearFillTheGap(5,13);
    ClearFillTheGap(5,14);
    ClearFillTheGap(5,15);
    ClearFillTheGap(5,16);
    ClearFillTheGap(5,17);
    ClearFillTheGap(5,18);
    ClearFillTheGap(5,19);
    ClearFillTheGap(5,20);
    ClearFillTheGap(5,21);
    ClearFillTheGap(5,22);
    ClearFillTheGap(5,23);
    ClearFillTheGap(5,24);
    ClearFillTheGap(5,25);

}
/* Code generated function */
function ClearQuestion6()
{
    const questionIndex = 5;
    ClearOpenAns(questionIndex);

}






