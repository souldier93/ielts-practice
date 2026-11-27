param(
    [string]$OutDir,
    [string]$TsOut
)

# Generates the Listening audio (WAV, 16 kHz mono) for IELTS Mock Test 1 using the
# built-in Windows voices, and writes the matching transcript (with timestamps) to
# src/lib/mock-tests/mock-test-1-transcripts.ts so audio and transcript always match.

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Speech

$root = Split-Path -Parent $PSScriptRoot
if (-not $OutDir) { $OutDir = Join-Path $root "public\audio\mock-test-1" }
if (-not $TsOut) { $TsOut = Join-Path $root "src\lib\mock-tests\mock-test-1-transcripts.ts" }
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

$F = "Microsoft Zira Desktop"
$M = "Microsoft David Desktop"

function T {
    param([string]$Speaker, [string]$Voice, [int]$Rate, [string]$Text, [string]$Spoken)
    if (-not $Spoken) { $Spoken = $Text }
    return [pscustomobject]@{ speaker = $Speaker; voice = $Voice; rate = $Rate; text = $Text; spoken = $Spoken }
}

function Build-Part {
    param([array]$Turns, [string]$WavPath)

    $format = New-Object System.Speech.AudioFormat.SpeechAudioFormatInfo(16000, [System.Speech.AudioFormat.AudioBitsPerSample]::Sixteen, [System.Speech.AudioFormat.AudioChannel]::Mono)
    $bytesPerSec = 32000
    $pause = New-Object byte[] ([int]($bytesPerSec * 0.5))
    $chunks = New-Object System.Collections.Generic.List[byte[]]
    $total = 0
    $meta = @()

    foreach ($turn in $Turns) {
        $start = [math]::Round($total / $bytesPerSec, 1)
        $mins = [math]::Floor($start / 60)
        $secs = [math]::Floor($start % 60)

        $synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
        $synth.SelectVoice($turn.voice)
        $synth.Rate = $turn.rate
        $ms = New-Object System.IO.MemoryStream
        $synth.SetOutputToAudioStream($ms, $format)
        $synth.Speak($turn.spoken)
        $synth.Dispose()
        $bytes = $ms.ToArray()
        $ms.Dispose()

        $chunks.Add($bytes); $total += $bytes.Length
        $chunks.Add($pause); $total += $pause.Length

        $meta += [pscustomobject]@{
            speaker = $turn.speaker
            time    = ("{0:D2}:{1:D2}" -f [int]$mins, [int]$secs)
            seconds = [double]$start
            text    = $turn.text
        }
    }

    $fs = [System.IO.File]::Create($WavPath)
    $bw = New-Object System.IO.BinaryWriter($fs)
    $bw.Write([System.Text.Encoding]::ASCII.GetBytes("RIFF"))
    $bw.Write([int](36 + $total))
    $bw.Write([System.Text.Encoding]::ASCII.GetBytes("WAVEfmt "))
    $bw.Write([int]16); $bw.Write([int16]1); $bw.Write([int16]1)
    $bw.Write([int]16000); $bw.Write([int]32000); $bw.Write([int16]2); $bw.Write([int16]16)
    $bw.Write([System.Text.Encoding]::ASCII.GetBytes("data"))
    $bw.Write([int]$total)
    foreach ($c in $chunks) { $bw.Write($c) }
    $bw.Flush(); $bw.Close(); $fs.Close()

    Write-Output ("{0}: {1}s" -f (Split-Path -Leaf $WavPath), [math]::Round($total / $bytesPerSec, 1)) | Out-Host
    return ,$meta
}

$E = "Receptionist (Emma)"
$D = "Caller (Daniel)"
$part1 = @(
    (T $E $F -1 "Good afternoon, Riverside Community Centre, Emma speaking. How can I help you?"),
    (T $D $M 0 "Hello. I'd like to enrol on one of your evening courses. I saw the leaflet for the beginners' photography class."),
    (T $E $F -1 "Lovely, that course is very popular. Can I start with your name, please?"),
    (T $D $M 0 "Yes, it's Daniel Whitmore. That's W-H-I-T-M-O-R-E." "Yes, it's Daniel Whitmore. That's W, H, I, T, M, O, R, E."),
    (T $E $F -1 "Thank you. And could I have your postcode?"),
    (T $D $M 0 "Sure, it's BS7 4QR." "Sure, it's B, S, 7, 4, Q, R."),
    (T $E $F -1 "Great. Now, the photography course used to start in February, but this year the first session is on the 14th of March." "Great. Now, the photography course used to start in February, but this year the first session is on the fourteenth of March."),
    (T $D $M 0 "The 14th of March. That suits me. And how much does the whole course cost?" "The fourteenth of March. That suits me. And how much does the whole course cost?"),
    (T $E $F -1 "The full price is 95 pounds for ten weeks. However, if you pay before the end of this month, it's reduced to 85 pounds." "The full price is ninety-five pounds for ten weeks. However, if you pay before the end of this month, it's reduced to eighty-five pounds."),
    (T $D $M 0 "I'll pay this week, then. Do I need my own camera?"),
    (T $E $F -1 "Not at all. The centre lends cameras to beginners, so you only need to bring a notebook, because the tutor gives a lot of technical tips."),
    (T $D $M 0 "Perfect. Which room is the class in?"),
    (T $E $F -1 "It was in Room 8 last year, but we've moved it to Room 12, on the first floor, because it has better lighting." "It was in Room eight last year, but we've moved it to Room twelve, on the first floor, because it has better lighting."),
    (T $D $M 0 "Room 12, got it. By the way, I chose an evening course because I work shifts at the hospital during the day." "Room twelve, got it. By the way, I chose an evening course because I work shifts at the hospital during the day."),
    (T $E $F -1 "That makes sense. You might also like to know that we offer a 10 percent discount to anyone over 60, and to full-time students, but not to centre members, I'm afraid." "That makes sense. You might also like to know that we offer a ten percent discount to anyone over sixty, and to full-time students, but not to centre members, I'm afraid."),
    (T $D $M 0 "I'm none of those, unfortunately. Is there parking at the centre?"),
    (T $E $F -1 "There's a small car park, but it fills up quickly in the evening, so most learners use the free car park behind the library, which is only a two-minute walk away."),
    (T $E $F -1 "Just one last question for our records. How did you hear about the course?"),
    (T $D $M 0 "A colleague mentioned it, and then I picked up the leaflet in the supermarket."),
    (T $E $F -1 "Wonderful. I'll email your confirmation today. Enjoy the course!")
)

$R = "Ranger (Mark)"
$part2 = @(
    (T $R $M 0 "Good morning, everyone, and welcome to Greenway Nature Reserve. My name is Mark, and I'm one of the volunteer rangers. Before you set off, I'll give you a quick overview of the reserve and a few safety points."),
    (T $R $M 0 "The reserve was created in 1998 on the site of an old clay quarry. When the quarry closed, the pits filled with rainwater, and these lakes now attract more than 120 species of birds." "The reserve was created in nineteen ninety-eight on the site of an old clay quarry. When the quarry closed, the pits filled with rainwater, and these lakes now attract more than a hundred and twenty species of birds."),
    (T $R $M 0 "Most visitors assume the reserve is funded by the city council, but in fact around 70 percent of our income comes from membership fees, and the rest from our cafe and shop." "Most visitors assume the reserve is funded by the city council, but in fact around seventy percent of our income comes from membership fees, and the rest from our cafe and shop."),
    (T $R $M 0 "Now, a word about safety. The paths around the lakes can be slippery after rain, but the biggest risk at this time of year is actually the wild cattle in the north meadow. Please keep your distance and never walk between a cow and her calf."),
    (T $R $M 0 "Dogs are welcome on the main trail, but they must be kept on a lead at all times, and they're not allowed in the bird hides."),
    (T $R $M 0 "Let me now tell you about the different areas you can explore. Starting at the visitor centre, if you head east you'll reach Kingfisher Hide. It was rebuilt last spring and now has wheelchair access, so it's ideal for visitors with limited mobility."),
    (T $R $M 0 "Further along is the Willow Walk. This boardwalk goes through the wet woodland, and it's the best place to see dragonflies in the summer months."),
    (T $R $M 0 "The Orchard is our newest area. Local schoolchildren planted the fruit trees there two years ago, and in autumn visitors are welcome to pick apples for free."),
    (T $R $M 0 "At the Lookout Tower you'll get the best view across the whole reserve, but please note it's closed on windy days for safety reasons."),
    (T $R $M 0 "The Reed Beds are where we run our guided bat walks. They start at dusk every Friday, and you need to book in advance at the visitor centre."),
    (T $R $M 0 "Finally, the Meadow Trail is the longest route, about five kilometres, and it's the quietest part of the reserve, so it's perfect if you'd like some peace and solitude."),
    (T $R $M 0 "Right, I hope you all enjoy your visit. If you have any questions, I'll be at the visitor centre until four o'clock.")
)

$MY = "Student (Maya)"
$TO = "Student (Tom)"
$part3 = @(
    (T $MY $F -1 "So, Tom, we need to finalise the plan for our food waste project before we meet Dr Patel on Thursday."),
    (T $TO $M 0 "Right. I've been thinking about why we chose the canteen in the first place. For me, the main reason is that the university publishes its waste data every month, so we won't have to collect everything ourselves."),
    (T $MY $F -1 "I thought Dr Patel suggested it, actually, but you're right, the published figures are what make it practical."),
    (T $TO $M 0 "I looked at last year's figures, and the surprising thing was that most of the waste wasn't food left on plates. Nearly 60 percent was food that was prepared but never served." "I looked at last year's figures, and the surprising thing was that most of the waste wasn't food left on plates. Nearly sixty percent was food that was prepared but never served."),
    (T $MY $F -1 "That's interesting. It suggests the problem is planning in the kitchen rather than student behaviour."),
    (T $TO $M 0 "Exactly. So for our method, I'd prefer to interview the kitchen staff rather than send out an online survey to students. Surveys usually get very low response rates."),
    (T $MY $F -1 "I agree. We could still weigh the leftovers on a few days, but interviews should be our main method."),
    (T $TO $M 0 "What worries me most is the deadline. The interviews will take a long time to transcribe."),
    (T $MY $F -1 "Hmm, I'm less concerned about time. My real worry is getting permission from the catering manager, because she's very busy and hasn't replied to my email."),
    (T $TO $M 0 "Let's not panic. Dr Patel knows her, so he could introduce us."),
    (T $MY $F -1 "Good idea. And for the final presentation, I think we should finish with practical recommendations rather than just a summary of statistics."),
    (T $TO $M 0 "Agreed. Now let's divide up the tasks. I'm happy to design the interview questions."),
    (T $MY $F -1 "Great. Then I'll contact the catering manager, since I've already emailed her once."),
    (T $TO $M 0 "Fine. What about analysing the waste data from the website? I'm better with spreadsheets, so I'll take that."),
    (T $MY $F -1 "Okay. The literature review is a big job, so I think we should share it and each read half of the articles."),
    (T $TO $M 0 "Sounds fair. And the slides for the presentation, could you do those? You're much better at design than me."),
    (T $MY $F -1 "Sure, I'll make the slides.")
)

$L = "Lecturer"
$part4 = @(
    (T $L $M -1 "Today I'm going to talk about bicycle-sharing schemes, which have spread to more than a thousand cities around the world, and look at how they developed over three generations."),
    (T $L $M -1 "The first generation appeared in Amsterdam in 1965, when a group of activists painted fifty bicycles white and left them unlocked on the streets for anyone to use. Unfortunately, most of the bikes were stolen or thrown into the canals within a few weeks, and the scheme collapsed." "The first generation appeared in Amsterdam in nineteen sixty-five, when a group of activists painted fifty bicycles white and left them unlocked on the streets for anyone to use. Unfortunately, most of the bikes were stolen or thrown into the canals within a few weeks, and the scheme collapsed."),
    (T $L $M -1 "The second generation began in Copenhagen in the 1990s. Here, users unlocked a bike by inserting a coin, rather like a supermarket trolley. The coin was returned when the bike was brought back, but because riders remained anonymous, theft was still a serious problem." "The second generation began in Copenhagen in the nineteen nineties. Here, users unlocked a bike by inserting a coin, rather like a supermarket trolley. The coin was returned when the bike was brought back, but because riders remained anonymous, theft was still a serious problem."),
    (T $L $M -1 "The third generation, which is what most cities use today, relies on technology. Riders register with a smartphone app or a membership card, and every bike carries a GPS tracker, which means its location is always known. This single change reduced theft dramatically." "The third generation, which is what most cities use today, relies on technology. Riders register with a smartphone app or a membership card, and every bike carries a G, P, S tracker, which means its location is always known. This single change reduced theft dramatically."),
    (T $L $M -1 "Paris launched one of the largest third-generation schemes in 2007. Interestingly, the city did not pay for it directly. Instead, an advertising company provided the bikes in exchange for the right to use public billboards." "Paris launched one of the largest third-generation schemes in two thousand and seven. Interestingly, the city did not pay for it directly. Instead, an advertising company provided the bikes in exchange for the right to use public billboards."),
    (T $L $M -1 "Of course, these schemes face challenges. The most expensive part of running them is not repairing the bikes but redistribution, which means moving bikes by van from full stations to empty ones, especially at the end of the morning rush hour."),
    (T $L $M -1 "Some cities now encourage riders to do this work themselves. In London, for example, users earn reward points if they return a bike to a station that is almost empty."),
    (T $L $M -1 "More recently, dockless systems have appeared, where bikes can be left anywhere. While convenient, they have created a new problem: clutter. In several cities, piles of abandoned bikes have blocked pavements, forcing local authorities to introduce strict parking zones."),
    (T $L $M -1 "Looking ahead, researchers believe the future lies in electric bikes, which make cycling possible in hilly cities and for older riders. Early data suggests that e-bikes are used almost twice as often as conventional ones."),
    (T $L $M -1 "In our next session, we'll look at how these schemes affect public health.")
)

$parts = @($part1, $part2, $part3, $part4)
$sb = New-Object System.Text.StringBuilder
[void]$sb.AppendLine("// AUTO-GENERATED by scripts/generate-mock-test-audio.ps1 - do not edit by hand.")
[void]$sb.AppendLine("// The audio files in public/audio/mock-test-1 are generated from exactly this text.")
[void]$sb.AppendLine("import type { MockTranscriptTurn } from './types';")
[void]$sb.AppendLine("")
[void]$sb.AppendLine("export const MOCK_TEST_1_TRANSCRIPTS: Record<number, MockTranscriptTurn[]> = {")
for ($i = 0; $i -lt $parts.Count; $i++) {
    $partNo = $i + 1
    $meta = Build-Part -Turns $parts[$i] -WavPath (Join-Path $OutDir "part-$partNo.wav")
    $json = ConvertTo-Json -InputObject @($meta) -Depth 4
    [void]$sb.AppendLine("  ${partNo}: $json,")
}
[void]$sb.AppendLine("};")
[System.IO.File]::WriteAllText($TsOut, $sb.ToString(), (New-Object System.Text.UTF8Encoding($false)))
Write-Output "Wrote transcripts to $TsOut"
