import { NextRequest, NextResponse } from "next/server";

const SITUATION_CONTEXTS: Record<string, string> = {
  late_reply: "responding to someone who took a very long time to reply to your message",
  ignored_email: "following up on an email that was completely ignored",
  missed_deadline: "addressing someone who missed an important deadline",
  unclear_request: "responding to a vague or unclear request",
  unpaid_invoice: "following up on an overdue payment or invoice",
  meeting_no_show: "addressing someone who didn't show up to a scheduled meeting",
  bad_feedback: "professionally responding to criticism or negative feedback",
  scope_creep: "addressing additional work requests without additional compensation",
  annoying_coworker: "dealing with an annoying or difficult colleague",
  micromanager: "responding to a micromanaging boss who keeps checking in",
};

const AGGRESSION_STYLES: Record<number, string> = {
  1: "Politely concerned but understanding. Use phrases like 'I hope everything is okay' and 'no rush, but'. Be genuinely nice but slightly pointed.",
  2: "Professionally disappointed. Use 'As per my previous email' and 'I wanted to circle back'. Slightly colder tone.",
  3: "Cordially irritated. Use 'Per my last email', 'As I mentioned', 'Just to clarify'. Add subtle digs disguised as helpfulness.",
  4: "Warmly hostile. Use 'As previously discussed', 'I trust this was an oversight', 'For your reference'. Maximum corporate weaponry while maintaining deniability.",
  5: "Nuclear professional. Pull out all stops: 'Per our conversation dated...', 'As clearly outlined in...', 'I'm sure you'll agree that...'. Devastating but lawsuit-proof.",
};

// Mock emails for demo
const MOCK_EMAILS: Record<string, Record<number, { subject: string; body: string }[]>> = {
  late_reply: {
    1: [
      {
        subject: "Re: Following Up",
        body: `Hi there,

I hope this message finds you well! I just wanted to check in since I hadn't heard back from my previous email. I completely understand that things get busy - we've all been there!

Whenever you have a moment, I'd love to hear your thoughts.

No rush at all, but just wanted to make sure it didn't get lost in the shuffle.

Best regards`
      }
    ],
    3: [
      {
        subject: "Re: Following Up (2nd Request)",
        body: `Hi,

I wanted to circle back on my previous email from last week. I understand we're all juggling multiple priorities, but I did want to ensure this didn't slip through the cracks.

Per my last message, I was hoping to get your input on this matter. I've attached the original email below for your convenience, as I know inboxes can get quite full.

Looking forward to your response at your earliest convenience.

Best regards`
      }
    ],
    5: [
      {
        subject: "Re: Following Up - Action Required",
        body: `Hello,

As per my previous emails dated [DATE] and [DATE], I am still awaiting your response regarding the matter discussed.

I trust this delay was an oversight, as I'm sure you understand the time-sensitive nature of this request, which was clearly outlined in my original correspondence.

For your reference, I have CC'd [relevant stakeholders] to ensure visibility and maintain proper documentation of our communication timeline.

I'm confident we can resolve this promptly. I remain available at your earliest convenience, though I would appreciate a response by EOD today.

Warm regards`
      }
    ]
  },
  ignored_email: {
    1: [
      {
        subject: "Just Checking In!",
        body: `Hey!

Hope you're doing well! I just wanted to make sure my last email made it through - sometimes these things end up in spam folders, you know how it is!

Whenever you get a chance to take a look, I'd really appreciate it.

Thanks so much!`
      }
    ],
    3: [
      {
        subject: "Following Up on My Previous Email",
        body: `Hi,

I wanted to follow up on the email I sent on [DATE]. I haven't received a response yet, and I wanted to make sure it didn't get buried in your inbox.

I understand you're busy, but this matter does require your attention when you have a moment.

I've re-attached the relevant information for your convenience.

Thanks for your time.`
      }
    ],
    5: [
      {
        subject: "URGENT: Fourth Follow-Up - Response Required",
        body: `Hello,

This is my fourth attempt to reach you regarding the matter I initially raised on [DATE].

As you may recall from my previous communications (dated [DATE], [DATE], and [DATE]), this issue requires your immediate attention. I have documented each of my outreach attempts for our records.

I am CC'ing your manager to ensure this receives the appropriate level of priority. I trust we can finally move forward on this matter.

Please confirm receipt of this email and provide a timeline for your response.

Best regards`
      }
    ]
  },
  missed_deadline: {
    3: [
      {
        subject: "Re: Project Timeline Update Needed",
        body: `Hi,

I noticed that the deliverable we discussed, which was due on [DATE], hasn't come through yet. I wanted to check in and see if there's anything blocking progress.

As I mentioned in our previous conversations, this timeline was established to ensure we meet our downstream commitments. I trust you understand the impact of any delays.

Could you please provide an updated ETA at your earliest convenience?

Thanks for your attention to this matter.`
      }
    ],
    5: [
      {
        subject: "Missed Deadline - Escalation Notice",
        body: `Hello,

As documented in our project plan dated [DATE] and confirmed in our meeting on [DATE], the deliverable was due on [DATE]. As of today, I have not received the completed work.

I want to be transparent: this delay has impacted our ability to meet commitments to other stakeholders, who have been informed of the situation.

I am escalating this matter to ensure appropriate visibility. Please provide a written explanation for the delay and a revised timeline by end of day.

I'm confident we can find a path forward, and I remain committed to supporting a successful outcome.

Regards`
      }
    ]
  },
  unpaid_invoice: {
    3: [
      {
        subject: "Friendly Reminder: Invoice #[NUMBER]",
        body: `Hi,

I hope you're having a great week! I just wanted to send a friendly reminder about Invoice #[NUMBER], which was due on [DATE].

I'm sure this is just an oversight - these things happen! If there are any issues with the invoice or the payment process, please let me know and I'd be happy to help sort it out.

I've attached the invoice again for your convenience.

Thanks so much!`
      }
    ],
    5: [
      {
        subject: "OVERDUE: Invoice #[NUMBER] - Final Notice Before Collection",
        body: `Dear Accounts Payable,

This letter serves as formal notice regarding Invoice #[NUMBER], originally issued on [DATE] with payment terms of Net 30. The invoice is now [X] days past due.

Despite multiple previous communications (dated [DATE], [DATE], and [DATE]), payment has not been received. Per our service agreement section [X], late payments are subject to a [X]% monthly interest charge.

If payment is not received within 7 business days, we will have no choice but to refer this matter to our collections department and suspend any ongoing services.

I trust this can be resolved without further escalation. Please remit payment immediately or contact me to discuss a payment arrangement.

Regards`
      }
    ]
  },
  annoying_coworker: {
    3: [
      {
        subject: "Quick Note on Collaboration",
        body: `Hi,

I wanted to touch base about how we've been working together. I really value our collaboration, and I think there might be some opportunities to make it even smoother.

I've noticed that sometimes our communication styles are a bit different, and I thought it might help if we aligned on a few things. Maybe we could grab coffee and chat about the best way to work together going forward?

Looking forward to continuing to work with you!

Best`
      }
    ],
    5: [
      {
        subject: "Request to Discuss Working Relationship",
        body: `Hi,

I'm reaching out to formally document some concerns regarding our working relationship that I believe are impacting team productivity.

Specifically, I've noticed patterns in our interactions that have created some challenges. Rather than enumerate them here, I think it would be productive to schedule time with our manager present to discuss how we can work together more effectively.

I'm committed to finding a constructive path forward and hope you are as well.

I've CC'd HR for awareness, as I believe having proper documentation of this conversation is in both our interests.

Best regards`
      }
    ]
  },
};

function getRandomEmail(situationId: string, aggressionLevel: number): { subject: string; body: string } {
  const situationEmails = MOCK_EMAILS[situationId];
  
  if (!situationEmails) {
    // Fallback generic emails
    return {
      subject: "Following Up",
      body: `Hi,

I wanted to follow up on our previous conversation. As I mentioned, this matter requires your attention.

I trust you'll give this the priority it deserves.

Best regards`
    };
  }

  // Find closest aggression level
  const availableLevels = Object.keys(situationEmails).map(Number).sort((a, b) => a - b);
  let closestLevel = availableLevels[0];
  for (const level of availableLevels) {
    if (level <= aggressionLevel) {
      closestLevel = level;
    }
  }

  const emails = situationEmails[closestLevel];
  return emails[Math.floor(Math.random() * emails.length)];
}

export async function POST(request: NextRequest) {
  try {
    const { situationId, aggressionLevel, context } = await request.json();

    if (!situationId || !aggressionLevel) {
      return NextResponse.json(
        { error: "Situation and aggression level are required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;
    let email: { subject: string; body: string };

    if (apiKey) {
      const situationContext = SITUATION_CONTEXTS[situationId] || "a professional workplace situation";
      const aggressionStyle = AGGRESSION_STYLES[aggressionLevel] || AGGRESSION_STYLES[3];

      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content: `You are a passive-aggressive email generator. Generate professional but subtly hostile emails.

Style: ${aggressionStyle}

Rules:
- Always maintain plausible deniability
- Use corporate jargon as a weapon
- Be technically polite while being devastating
- Include classic passive-aggressive phrases
- Never use explicitly rude language
- Return JSON format: { "subject": "...", "body": "..." }`,
            },
            {
              role: "user",
              content: `Generate a passive-aggressive email for: ${situationContext}${context ? `\n\nAdditional context: ${context}` : ""}`,
            },
          ],
          temperature: 0.8,
          max_tokens: 500,
        }),
      });

      if (!response.ok) {
        throw new Error("OpenAI API error");
      }

      const data = await response.json();
      const content = data.choices[0].message.content;
      
      try {
        email = JSON.parse(content);
      } catch {
        // If JSON parsing fails, create a structured response
        email = {
          subject: "Following Up",
          body: content.replace(/^["']|["']$/g, ""),
        };
      }
    } else {
      // Use mock emails
      await new Promise((resolve) => setTimeout(resolve, 1000));
      email = getRandomEmail(situationId, aggressionLevel);
    }

    return NextResponse.json({
      subject: email.subject,
      body: email.body,
      situationId,
      aggressionLevel,
    });
  } catch (error) {
    console.error("Generate API error:", error);
    return NextResponse.json(
      { error: "Failed to generate email" },
      { status: 500 }
    );
  }
}

