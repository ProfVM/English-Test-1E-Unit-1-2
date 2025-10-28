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
    var weight = DecodeNumber('AfqAoLMELAg=', 10, 0, 99999);
    var numOfAnswers = 0;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('n4DgBVsK8B8=', 10, -1000, 1000),DecodeDecimal('TuJ9EFwp/aM=', 10, -1000, 1000),DecodeDecimal('TuJ9EFwp/aM=', 10, -1000, 1000));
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
    var weight = DecodeNumber('TSaUJ6tSE/g=', 20, 0, 99999);
    var numOfAnswers = 14;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('YBDGQwxu2yw=', 379, -1000, 1000),DecodeDecimal('98vT7hEbuf0=', 379, -1000, 1000),DecodeDecimal('98vT7hEbuf0=', 379, -1000, 1000));
    question.num = 2;
    question.answers.length = 0;
    question.shortTextQuestion = "Fill in the gaps with the missing words or phrases.";
    question.noChoice = false;
    choice = $('#idGap2_0').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('+XOGdza4YTE='));
    var answer0 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer0);
    choice = $('#idGap2_1').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('E5Ml6acHWOQ='));
    var answer1 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer1);
    choice = $('#idGap2_2').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('c5SyTUJWp8g='));
    valuation[1] = unescape(DecodeString('BPGgT9y1cu8='));
    var answer2 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer2);
    choice = $('#idGap2_3').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('AVvoJZdZdK4='));
    var answer3 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer3);
    choice = $('#idGap2_4').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('c5SyTUJWp8g='));
    valuation[1] = unescape(DecodeString('BPGgT9y1cu8='));
    var answer4 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer4);
    choice = $('#idGap2_5').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('yBx0P0qKAGI='));
    var answer5 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer5);
    choice = $('#idGap2_6').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('3bnQTouI6Hg='));
    var answer6 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer6);
    choice = $('#idGap2_7').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('zbSBHpnPWno='));
    valuation[1] = unescape(DecodeString('qWio7wTVcyg='));
    var answer7 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer7);
    choice = $('#idGap2_8').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('0/KqZvUqIJI='));
    valuation[1] = unescape(DecodeString('4mSe8cYCRvxtab2RaCyvpg=='));
    var answer8 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer8);
    choice = $('#idGap2_9').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('iOWDsaWJaZ74C00B'));
    valuation[1] = unescape(DecodeString('nlViAhkXqdQ='));
    var answer9 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer9);
    choice = $('#idGap2_10').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('d/0jfpGNZHk='));
    var answer10 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer10);
    choice = $('#idGap2_11').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('iOWDsaWJaZ74C00B'));
    valuation[1] = unescape(DecodeString('nlViAhkXqdQ='));
    var answer11 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer11);
    choice = $('#idGap2_12').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('Xpx4MCddILA='));
    valuation[1] = unescape(DecodeString('Zd4FTPfmtbo='));
    var answer12 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer12);
    choice = $('#idGap2_13').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('6LLvZoIo8QYm1IdPFqCceg=='));
    valuation[1] = unescape(DecodeString('Mqq+MSpXasRGsYgwugGyT0rHgzxP7Y2Z'));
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
    var weight = DecodeNumber('cEjnB7tsj5k=', 389, 0, 99999);
    var numOfAnswers = 24;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('FA1kRvo4/Hk=', 225, -1000, 1000),DecodeDecimal('ApoSPgYrMS4=', 225, -1000, 1000),DecodeDecimal('ApoSPgYrMS4=', 225, -1000, 1000));
    question.num = 3;
    question.answers.length = 0;
    question.shortTextQuestion = "Complete the sentences with the correct form of the verb in brackets. Use present simple or present continuous, and apply other grammar rules when necessary.";
    question.noChoice = false;
    choice = $('#idGap3_0').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('mqG+ep8cImk='));
    var answer0 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer0);
    choice = $('#idGap3_1').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('QZBCxLyHKA9uyS2ZkQVRBg=='));
    valuation[1] = unescape(DecodeString('mJz+xlmdX3zvISt3'));
    var answer1 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer1);
    choice = $('#idGap3_2').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('oSZUD+TLWC8sbRya'));
    var answer2 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer2);
    choice = $('#idGap3_3').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('ec67VB+FvEA='));
    var answer3 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer3);
    choice = $('#idGap3_4').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('esG1LqSigxfWDfUo'));
    var answer4 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer4);
    choice = $('#idGap3_5').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('h068rI09dpk='));
    var answer5 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer5);
    choice = $('#idGap3_6').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('ecdOfmEhmEvReA3HjEajkw=='));
    valuation[1] = unescape(DecodeString('MStGTvycIQVq4TgrGTv+zg=='));
    var answer6 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer6);
    choice = $('#idGap3_7').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('4IhKpv1ZjxNjhnLv'));
    var answer7 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer7);
    choice = $('#idGap3_8').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('xvzbDXhIn0omVe5qmG9yaA=='));
    var answer8 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer8);
    choice = $('#idGap3_9').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('AN+y291lcjA='));
    var answer9 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer9);
    choice = $('#idGap3_10').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('UwdHcZL/Pb6QJv+N'));
    valuation[1] = unescape(DecodeString('nE6zcZIdN8VdkdA6'));
    var answer10 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer10);
    choice = $('#idGap3_11').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('HrLVnNezPRI='));
    var answer11 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer11);
    choice = $('#idGap3_12').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('97+XQQQ45wvmHCe2'));
    var answer12 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer12);
    choice = $('#idGap3_13').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('0EDSCzyGqH7l4IWs0f8D4VPUHjUgoSaW'));
    var answer13 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer13);
    choice = $('#idGap3_14').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('zCb0ab0puN8='));
    valuation[1] = unescape(DecodeString('c5SyTUJWp8g='));
    var answer14 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer14);
    choice = $('#idGap3_15').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('ayL+wKgMAvM='));
    var answer15 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer15);
    choice = $('#idGap3_16').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('4LgGrjrED5Y8ongU'));
    var answer16 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer16);
    choice = $('#idGap3_17').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('lfyTkeSpuwE='));
    var answer17 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer17);
    choice = $('#idGap3_18').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('3gdaYm0bimppam0R'));
    var answer18 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer18);
    choice = $('#idGap3_19').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('GYYr+5tray8uF4xi'));
    var answer19 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer19);
    choice = $('#idGap3_20').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('8wjISL4YksF/Nmtz'));
    var answer20 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer20);
    choice = $('#idGap3_21').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('r2IB1S/QfsDWxkku'));
    var answer21 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer21);
    choice = $('#idGap3_22').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('FaFuXI4t/JQ='));
    valuation[1] = unescape(DecodeString('qjDpXhPfZAM='));
    var answer22 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer22);
    choice = $('#idGap3_23').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('Vz6nUVuewGc='));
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
    var weight = DecodeNumber('yiuIZlQhLvg=', 235, 0, 99999);
    var numOfAnswers = 26;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('xOfwjlM8g/M=', 235, -1000, 1000),DecodeDecimal('d7POySf2oFM=', 235, -1000, 1000),DecodeDecimal('d7POySf2oFM=', 235, -1000, 1000));
    question.num = 4;
    question.answers.length = 0;
    question.shortTextQuestion = "Complete the sentences with one suitable word from the vocabulary list.(Daily routine, free-time activities, clothes, adjectives, phrasal verbs for clothes, shops, etc.)";
    question.noChoice = false;
    choice = $('#idGap4_0').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('d8j6DH97MqE='));
    var answer0 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer0);
    choice = $('#idGap4_1').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('9VoCCG9wVCM='));
    var answer1 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer1);
    choice = $('#idGap4_2').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('j9EdnZp8c/8='));
    var answer2 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer2);
    choice = $('#idGap4_3').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('WQ5ZqgMTV5A='));
    var answer3 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer3);
    choice = $('#idGap4_4').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('5KP9FBFIizk='));
    var answer4 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer4);
    choice = $('#idGap4_5').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('mdbQcYoANfw='));
    var answer5 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer5);
    choice = $('#idGap4_6').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('dZ8kTV9gTgA='));
    var answer6 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer6);
    choice = $('#idGap4_7').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('b8LjIIhgNAQ='));
    var answer7 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer7);
    choice = $('#idGap4_8').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('kYNlmZ8bpvU='));
    var answer8 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer8);
    choice = $('#idGap4_9').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('yt7qwfBua1Q='));
    valuation[1] = unescape(DecodeString('WaRM1vnu33E='));
    var answer9 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer9);
    choice = $('#idGap4_10').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('LgBU1qyGiks='));
    valuation[1] = unescape(DecodeString('2jo18GAJcps='));
    var answer10 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer10);
    choice = $('#idGap4_11').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('x/kJZF8MxyI='));
    var answer11 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer11);
    choice = $('#idGap4_12').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('/rd54BrpG1U='));
    var answer12 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer12);
    choice = $('#idGap4_13').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('3W/KKtt4S48='));
    var answer13 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer13);
    choice = $('#idGap4_14').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('xeM7i8TyJMs='));
    var answer14 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer14);
    choice = $('#idGap4_15').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('QbP+OmXSELg='));
    var answer15 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer15);
    choice = $('#idGap4_16').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('Mk1vq363K1E='));
    var answer16 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer16);
    choice = $('#idGap4_17').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('lLGn34GcWsc='));
    valuation[1] = unescape(DecodeString('FuSkSuVrEmI='));
    var answer17 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer17);
    choice = $('#idGap4_18').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('V+KI4Q/8nIpb1WxC6pssPA=='));
    var answer18 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer18);
    choice = $('#idGap4_19').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('YUAHBotteoY='));
    valuation[1] = unescape(DecodeString('yaUkrUYgfJZQM9UR'));
    var answer19 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer19);
    choice = $('#idGap4_20').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('FWdQ1Gzoe+8='));
    var answer20 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer20);
    choice = $('#idGap4_21').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('ZqaBVEJhEVs='));
    valuation[1] = unescape(DecodeString('4RIKjMO0ZqM='));
    var answer21 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer21);
    choice = $('#idGap4_22').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('nwCpoMh5QnA='));
    var answer22 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer22);
    choice = $('#idGap4_23').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('85hSmooIcuY='));
    var answer23 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer23);
    choice = $('#idGap4_24').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('SqOAG4eIrls='));
    var answer24 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer24);
    choice = $('#idGap4_25').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('fQYxVFjYgsA='));
    valuation[1] = unescape(DecodeString('QBVWjw3v/+k='));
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
    var weight = DecodeNumber('OqPDZKZC9bs=', 604, 0, 99999);
    var numOfAnswers = 26;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('ij5qZwvFbFI=', 604, -1000, 1000),DecodeDecimal('myXJaX+vuaI=', 604, -1000, 1000),DecodeDecimal('myXJaX+vuaI=', 604, -1000, 1000));
    question.num = 5;
    question.answers.length = 0;
    question.shortTextQuestion = "My Typical Day";
    question.noChoice = false;
    choice = $('#idGap5_0').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('graW4IVxStQ='));
    var answer0 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer0);
    choice = $('#idGap5_1').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('ec67VB+FvEA='));
    var answer1 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer1);
    choice = $('#idGap5_2').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('d8j6DH97MqE='));
    var answer2 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer2);
    choice = $('#idGap5_3').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('3LIa7nSPaf4='));
    var answer3 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer3);
    choice = $('#idGap5_4').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('gKMpaGZhUFzudqI6'));
    valuation[1] = unescape(DecodeString('5kIZ7Rgr8xc='));
    var answer4 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer4);
    choice = $('#idGap5_5').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('OJpwfDSK0ig='));
    var answer5 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer5);
    choice = $('#idGap5_6').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('nwCpoMh5QnA='));
    var answer6 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer6);
    choice = $('#idGap5_7').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('BSSS5J/jG/w='));
    var answer7 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer7);
    choice = $('#idGap5_8').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('9VoCCG9wVCM='));
    var answer8 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer8);
    choice = $('#idGap5_9').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('7gc54P97iLU='));
    var answer9 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer9);
    choice = $('#idGap5_10').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('aGTgEK19aDQ='));
    valuation[1] = unescape(DecodeString('4E49F7sjVfs='));
    var answer10 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer10);
    choice = $('#idGap5_11').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('BbzTtrf1OFA='));
    var answer11 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer11);
    choice = $('#idGap5_12').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('cVdTNc+g7gM='));
    var answer12 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer12);
    choice = $('#idGap5_13').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(2);
    valuation[0] = unescape(DecodeString('2afcfo++7/eGbBfO'));
    valuation[1] = unescape(DecodeString('D9oV7yASde4J26Pa'));
    var answer13 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer13);
    choice = $('#idGap5_14').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('F3jbWDqIAr8='));
    var answer14 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer14);
    choice = $('#idGap5_15').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('YeQodYfCGXg='));
    var answer15 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer15);
    choice = $('#idGap5_16').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('97+XQQQ45wvmHCe2'));
    var answer16 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer16);
    choice = $('#idGap5_17').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('uBp+Y4tz+XU='));
    var answer17 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer17);
    choice = $('#idGap5_18').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('uBp+Y4tz+XU='));
    var answer18 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer18);
    choice = $('#idGap5_19').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('LfOPf1iwDkk='));
    var answer19 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer19);
    choice = $('#idGap5_20').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('/rd54BrpG1U='));
    var answer20 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer20);
    choice = $('#idGap5_21').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('AKHVjiskfS4='));
    var answer21 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer21);
    choice = $('#idGap5_22').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('jNqoeo+6MCo='));
    var answer22 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer22);
    choice = $('#idGap5_23').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('WQ5ZqgMTV5A='));
    var answer23 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer23);
    choice = $('#idGap5_24').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('apMFq1Q/Cqg='));
    var answer24 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer24);
    choice = $('#idGap5_25').val();
    if ((choice == null) || (choice === '')) question.noChoice=true;
    valuation = new Array(1);
    valuation[0] = unescape(DecodeString('usMUCC9rr6Y='));
    var answer25 = new Answer(choice,valuation,1,0,'');
    question.answers.push(answer25);
    return question;

}
/* Code generated function */
function InitQuestion6()
{
    const type = QMAKE_OPENANS;
    const questionIndex = 5;
    var weight = DecodeNumber('lKLs9upnOl8=', 614, 0, 99999);
    var numOfAnswers = 0;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('lKLs9upnOl8=', 614, -1000, 1000),DecodeDecimal('U2NU0Fs0fAw=', 614, -1000, 1000),DecodeDecimal('U2NU0Fs0fAw=', 614, -1000, 1000));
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






