// SEO / GEO content for the Secretary landing page: use cases, a comparison table, and an FAQ.
// Written for AI-search extraction — front-loaded, self-contained, concrete answers rather than
// marketing adjectives. The FAQ data is also the source for the FAQPage JSON-LD injected by
// app/[locale]/page.tsx, so visible text and schema text stay identical.
//
// Only `en` and `zh` here, matching lib/i18n/config.ts: the app itself is bilingual, and a site
// locale the app cannot speak would send someone to an interface they can't read.

type Bi = Record<string, string>; // always has `en`; may have `zh`

export const USE_HEADING: Bi = {
  en: "What people use it for",
  zh: "大家都用它做什么",
};

export const USE_CASES: Bi[] = [
  {
    en: "The things that repeat — medication, rent, standing meetings, the bins. Say it once as a repeat; ticking off today's advances it to the next occurrence instead of ending the series.",
    zh: "那些会重复的事 —— 吃药、房租、固定的会、倒垃圾。说一次设成循环；勾掉今天这一次会推进到下一次，而不是把整个循环结束掉。",
  },
  {
    en: "The things far enough away that you'll have stopped thinking about them — a renewal eleven months out, a callback next Tuesday. The reminder is scheduled on the device itself, so it survives reinstalling nothing and rebooting everything.",
    zh: "那些远到你早就不再惦记的事 —— 十一个月后的续费、下周二要回的电话。提醒挂在设备本机上，所以重启之后它会自己回来。",
  },
  {
    en: "When you're away from your phone — reminders also land in Telegram and Discord, and you can add a task by messaging the bot from a laptop.",
    zh: "人不在手机旁边时 —— 提醒同样会落到 Telegram 和 Discord，你也可以在电脑上给 bot 发条消息就建好一个任务。",
  },
  {
    en: "Keeping track of what you actually did — tell it what you finished, including things that were never on the list. Entries can be backdated to when they really happened, and asked about later.",
    zh: "记录你到底做了什么 —— 告诉它你完成了什么，包括那些从来没进过待办的事。条目可以回填到它真正发生的时刻，之后还能问它。",
  },
  {
    en: "Phones that fight background apps — Xiaomi, OPPO, vivo, OnePlus, Honor, Huawei / HarmonyOS. The device alarm is the primary path precisely because push cannot be relied on there, and the app reports when the system is suppressing it rather than failing quietly.",
    zh: "那些跟后台应用过不去的手机 —— 小米、OPPO、vivo、一加、荣耀、华为 / HarmonyOS。正因为在这些系统上推送靠不住，本机闹钟才是主通道；而当系统在压制它时，App 会明说，而不是悄悄失败。",
  },
];

export const COMPARISON: Record<string, { heading: string; columns: string[]; rows: string[][] }> = {
  en: {
    heading: "Secretary vs. other ways to be reminded",
    columns: ["", "Secretary", "A typical reminder app", "A chat bot"],
    rows: [
      ["Create a task by saying it in one sentence", "✓", "form fields", "✓"],
      ["Fires without network or Google services", "✓ device alarm", "varies", "✗ needs network"],
      ["Independent backup delivery channels", "✓ Telegram + Discord", "✗", "single channel"],
      ["Duplicate suppression across channels", "✓", "n/a", "✗"],
      ["Ticking a repeat advances it, not ends it", "✓", "varies", "varies"],
      ["Per-reminder delivery record you can read", "✓", "✗", "✗"],
      ["Open-source Android client", "✓", "usually closed", "usually closed"],
      ["Delete your account and data from in-app", "✓", "varies", "varies"],
    ],
  },
  zh: {
    heading: "Secretary 与其他提醒方式的对比",
    columns: ["", "Secretary", "常见提醒应用", "聊天机器人"],
    rows: [
      ["一句话就能建任务", "✓", "填表", "✓"],
      ["没有网络、没有 Google 服务也能响", "✓ 本机闹钟", "不一定", "✗ 需要网络"],
      ["彼此独立的备份投递渠道", "✓ Telegram + Discord", "✗", "只有一条"],
      ["跨渠道去重", "✓", "不适用", "✗"],
      ["勾掉循环任务是推进而非终结", "✓", "不一定", "不一定"],
      ["每条提醒都有可读的投递记录", "✓", "✗", "✗"],
      ["Android 客户端开源", "✓", "通常闭源", "通常闭源"],
      ["在 App 内即可删除账号与数据", "✓", "不一定", "不一定"],
    ],
  },
};

export const FAQ_HEADING: Bi = {
  en: "Frequently asked questions",
  zh: "常见问题",
};

export const FAQS: { q: Bi; a: Bi }[] = [
  {
    q: { en: "What is Secretary?", zh: "Secretary 是什么？" },
    a: {
      en: "Secretary is a free, open-source Android app for todos, reminders and a journal, where you create things by typing them the way you'd say them: \"remind me to take the bins out at 8 tomorrow\", \"every weekday at 9, stand up\". An assistant on the server reads what you meant and books it. Reminders are then delivered by your phone's own exact alarm, with Telegram and Discord as independent backups.",
      zh: "Secretary 是一款免费开源的 Android 应用，用来管理待办、提醒和日志。你像说话一样打出来就能创建：「明天早上八点提醒我倒垃圾」「每个工作日九点提醒我起来活动」。服务端的助手读懂你的意思并建好它。之后提醒由手机自己的精确闹钟送达，Telegram 与 Discord 作为彼此独立的备份。",
    },
  },
  {
    q: { en: "Do reminders work without internet?", zh: "没有网络时提醒还有效吗？" },
    a: {
      en: "Yes. Every reminder is scheduled as an exact alarm on the device itself, and that alarm fires with no network at all — it's the primary delivery path, not a fallback. The network is needed to create or change a task, and to deliver the Telegram / Discord copies. The alarm schedule is also saved on the phone, so it is restored after a reboot without needing to reach the server.",
      zh: "有效。每条提醒都会在设备本机挂一个精确闹钟，这个闹钟在完全没有网络时照样触发 —— 它是**主**投递通道，不是兜底。网络只在创建/修改任务、以及投递 Telegram / Discord 副本时才需要。闹钟排程也会保存在手机上，所以重启之后无需联网就能恢复。",
    },
  },
  {
    q: { en: "Will I get the same reminder three times?", zh: "同一条提醒会收到三遍吗？" },
    a: {
      en: "No. The channels recognise each other. When the phone's own alarm delivers a reminder, it tells the server, and the fallback push is dropped rather than sent. When a push arrives first, the app checks whether that reminder is already in the notification shade and skips posting a second one. Telegram and Discord are separate surfaces by design — you asked to be reachable there.",
      zh: "不会。几条通道之间会互相识别。手机自己的闹钟送达之后会告诉服务端，兜底推送就直接丢弃而不发出；而如果推送先到，App 会检查这条提醒是不是已经在通知栏里，是就不再弹第二条。Telegram 和 Discord 是刻意分开的入口 —— 那本来就是你要求能在那里被找到。",
    },
  },
  {
    q: { en: "Does it need Google Play services?", zh: "需要 Google Play 服务吗？" },
    a: {
      en: "No. Push notifications use Firebase when it's available, but push is only a supplement. On a phone with no Google services the device alarm and the chat channels still work — which is why the alarm was made the primary path in the first place.",
      zh: "不需要。推送在可用时会走 Firebase，但推送只是补充。在没有 Google 服务的手机上，本机闹钟与聊天渠道照常工作 —— 这正是当初把闹钟定为主通道的原因。",
    },
  },
  {
    q: { en: "Why does it ask for exact alarms and battery-optimization exemption?", zh: "为什么要精确闹钟和电池优化豁免权限？" },
    a: {
      en: "They solve two different problems. The exact-alarm permission governs whether a reminder may be scheduled for the precise moment you asked for, instead of being batched minutes later. The battery exemption governs whether the app is allowed to run when that alarm fires — measured on a ColorOS handset, without it the system froze the app and the alarms stopped arriving even though they were correctly scheduled. Neither is used for anything else.",
      zh: "它们解决的是两个不同的问题。精确闹钟权限决定的是「能否把提醒排在你指定的那一刻」，而不是被系统合批推迟几分钟；电池豁免决定的是「闹钟触发时应用是否被允许运行」—— 在一台 ColorOS 手机上实测：不豁免时系统会冻结应用，闹钟排得好好的却送不到。这两个权限不做别的事。",
    },
  },
  {
    q: { en: "What happens when I complete a repeating reminder?", zh: "完成一条循环提醒之后会怎样？" },
    a: {
      en: "You complete that one occurrence. The task stays on your list and moves to its next scheduled time — ticking off today's glass of water does not cancel the habit. The occurrence is written to your journal, so you can tell whether you already did it today, which is usually the reason you ticked it.",
      zh: "你完成的是**这一次**。任务仍留在列表里，并推进到下一个时刻 —— 勾掉今天那杯水不会把这个习惯取消。这一次会被记入日志，好让你分得清今天到底做没做，而那通常正是你勾它的原因。",
    },
  },
  {
    q: { en: "Is my data private?", zh: "我的数据私密吗？" },
    a: {
      en: "Your tasks, reminders, journal and chat are stored on the server so that reminders can be delivered when your phone is off, and so the assistant has context. What you type is passed to a language-model provider to be interpreted — that is how plain language becomes a scheduled reminder. On the device, your API key is encrypted under the Android Keystore, and cloud backup is deliberately switched off so that key is never copied to Google Drive. You can delete your account and every associated row from inside the app.",
      zh: "你的任务、提醒、日志与聊天保存在服务端，这样手机关机时提醒仍能送达，助手也才有上下文。你输入的内容会交给语言模型服务商去理解 —— 「一句话变成一条定时提醒」正是这么实现的。在设备上，API 密钥由 Android Keystore 加密保存，并且刻意关闭了云备份，以免它被复制到 Google Drive。你可以在 App 内删除账号及其关联的每一行数据。",
    },
  },
  {
    q: { en: "Can I run my own server?", zh: "可以自己搭服务端吗？" }, // kept as a question: people ask it, and an honest no beats silence
    a: {
      en: "Not at the moment. The Android app is open source, but the server is not published, so there is no self-hosted option today. The app ships pointing at ShuttleLab's instance, so there is nothing to set up either way.",
      zh: "目前不行。Android 客户端是开源的，但服务端没有公开，所以现阶段没有自建这个选项。App 出厂就指向 ShuttleLab 的实例，无论如何都不需要你配置任何东西。",
    },
  },
  {
    q: { en: "Is it on Google Play?", zh: "上架 Google Play 了吗？" },
    a: {
      en: "Not yet — install the APK from GitHub Releases. Android will warn about installing from outside the store; that warning is about the source, not about this app. The APK is built and signed by the project's public CI workflow from the same source you can read.",
      zh: "还没有 —— 请从 GitHub Releases 安装 APK。Android 会对「来自商店之外的安装」给出警告，那个警告针对的是来源，而不是这个应用本身。APK 由项目公开的 CI 流程、从你能读到的同一份源码构建并签名。",
    },
  },
  {
    q: { en: "What does it cost?", zh: "收费吗？" },
    a: {
      en: "Nothing. It is free, and the Android app is open source (AGPL-3.0), with no ads, no analytics and no tracking SDKs.",
      zh: "不收费。免费，且 Android 客户端开源（AGPL-3.0），没有广告、没有统计分析、没有追踪 SDK。",
    },
  },
];

export function SeoFaq({ locale }: { locale: string }) {
  const cmp = COMPARISON[locale] ?? COMPARISON.en;
  const pick = (b: Bi) => b[locale] ?? b.en;

  return (
    <>
      {/* Use cases */}
      <section className="bg-muted/30 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center text-2xl font-bold sm:text-3xl">{pick(USE_HEADING)}</h2>
          <ul className="space-y-3">
            {USE_CASES.map((u) => (
              <li key={u.en} className="flex gap-3 rounded-xl border border-border bg-card p-4 shadow-sm">
                <span className="mt-1 size-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                <p className="text-[15px] text-muted-foreground leading-relaxed">{pick(u)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center text-2xl font-bold sm:text-3xl">{cmp.heading}</h2>
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full border-collapse text-left text-[14px]">
              <thead>
                <tr className="bg-muted/50">
                  {cmp.columns.map((c, i) => (
                    <th key={i} className={`p-3 font-semibold ${i === 0 ? "" : "text-center"} ${i === 1 ? "text-primary" : ""}`}>
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cmp.rows.map((row, ri) => (
                  <tr key={ri} className="border-t border-border">
                    {row.map((cell, ci) => (
                      <td key={ci} className={`p-3 ${ci === 0 ? "text-muted-foreground" : "text-center"} ${ci === 1 ? "font-medium text-foreground" : "text-muted-foreground"}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-muted/30 py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center text-2xl font-bold sm:text-3xl">{pick(FAQ_HEADING)}</h2>
          <div className="space-y-5">
            {FAQS.map((f) => (
              <div key={f.q.en} className="rounded-xl border border-border bg-card p-5 shadow-sm">
                <h3 className="font-semibold">{pick(f.q)}</h3>
                <p className="mt-2 text-[15px] text-muted-foreground leading-relaxed">{pick(f.a)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
