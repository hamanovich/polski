import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

export const exerciseSets = [
  "CASE_PRACTICE", "CASE_TEST", "VERB_PRACTICE", "VERB_TEST", "PREP_PRACTICE", "PREP_TEST",
  "ADJ_PRACTICE", "ADJ_TEST", "ROD_PRACTICE", "ADV_PRACTICE", "PRON_PRACTICE",
  "CONJ_PRACTICE", "PART_PRACTICE", "ALT_PRACTICE", "PEOPLE_PRACTICE", "ALPHA_PRACTICE",
  "DIM_PRACTICE", "BRIDGE_PRACTICE", "NUM_PRACTICE", "QUESTION_PRACTICE", "NEG_PRACTICE",
  "ORDER_PRACTICE", "IMPERS_PRACTICE"
];

const smokeIds = [
  "bier-10", "bier-12", "bier-13", "adv-19", "pron-14", "pron-24",
  "pron-31", "bridge-7", "bridge-11", "bridge-13", "bridge-17", "mil-nie-ma-mleka"
];
const skipTheory = new Set(["s-games", "s-mil", "s-sek", "s-det", "s-zd", "s-sources"]);

function handbookCases(data){
  return exerciseSets.flatMap(name => [vm.runInContext(name, data)].flat().flatMap(practice =>
    practice.tasks.map(({id, prompt, passage, options, answers, explanation}) => ({
      id, source:"handbook", group:practice.id ? `${name}/${practice.id}` : name,
      section:practice.title, directions:practice.lead, prompt, passage, options, answers, explanation
    }))));
}

function gameCases(games, speed){
  const hint = item => games.rules[item.ruleId]?.text;
  return [
    ...games.milionerzy.map(({id, tier, topic, prompt, context, options, answer, explanation, ruleId}) => ({
      id, source:"milionerzy", group:tier, section:topic, prompt, context, options, answers:[answer], explanation, hint:hint({ruleId})
    })),
    ...games.detektyw.map(item => {
      const [slot, right, wrong] = item.text.match(/\{([^{}|]+)\|([^{}|]+)\}/);
      return {
        id:item.id, source:"detektyw", group:item.tier, prompt:item.text.replace(slot, "___"), context:item.context,
        markedForm:wrong, options:item.options, answers:[right], explanation:item.explanation, hint:hint(item)
      };
    }),
    ...games.zdanie.map(({id, tier, prompt, context, answers, extra, explanation, ruleId}) => ({
      id, source:"zdanie", group:tier, prompt, context, answers, extra, explanation, hint:hint({ruleId}),
      slots:answers[0].trim().split(/\s+/).length
    })),
    ...speed.items.map(({id, k, p, n, o, a, w}) => ({
      id:`sekunda/${id}`, source:"sekunda", group:k, context:speed.topics[k].ask, note:n,
      prompt:Array.isArray(p) ? p.join("___").trim() : p, options:o, answers:[o[a]], explanation:w
    }))
  ];
}

function drillCases(decks){
  return Object.entries(decks).flatMap(([deck, items]) =>
    items.map(({id, topic, prompt, cue, answers, explanation}) => ({
      id:`drill/${deck}/${id}`, source:"drills", group:deck, section:topic, prompt, context:cue, answers, explanation
    })));
}

function theoryCases(index){
  const seen = new Set();
  return index.flatMap(({id, tab, label, head, text}) => {
    const key = JSON.stringify([tab, head, text]);
    if(skipTheory.has(tab) || seen.has(key)) return [];
    seen.add(key);
    return [{id:`theory/${tab}/${id}`, source:"theory", group:tab, section:label, heading:head, text}];
  });
}

export async function loadEvalCases(){
  const run = async name => {
    const file = await readFile(new URL(`../${name}`, import.meta.url), "utf8");
    const context = vm.createContext({});
    vm.runInContext(file, context, {filename:name});
    return context;
  };
  const [data, game, speed, trainer, search] = await Promise.all([
    run("data.js"), run("game-data.js"), run("sekunda-data.js"),
    run("trainer-data.js"), run("search-index.js")
  ]);
  const items = [
    ...handbookCases(data),
    ...gameCases(game.GAME_DATA, speed.SEKUNDA_DATA),
    ...drillCases(trainer.TRAINER_DATA.sentences),
    ...theoryCases(search.SEARCH_INDEX)
  ];
  assert.equal(new Set(items.map(item => item.id)).size, items.length, "ID eval должны быть уникальными");
  return items;
}

export function selectEvalCases(all, profile){
  if(profile === "full" || profile === "inventory") return all;
  const byId = new Map(all.map(item => [item.id, item]));
  const selected = new Map(smokeIds.map(id => {
    assert(byId.has(id), `В корпусе отсутствует задание ${id}`);
    return [id, byId.get(id)];
  }));
  if(profile === "smoke") return [...selected.values()];
  assert.equal(profile, "sample", "EVAL_PROFILE должен быть smoke, sample, full или inventory");

  const groups = Map.groupBy(all, item => `${item.source}/${item.group}`);
  for(const items of groups.values()){
    for(const percentile of [1 / 3, 2 / 3]){
      const item = items[Math.floor(items.length * percentile)];
      selected.set(item.id, item);
    }
  }
  return [...selected.values()];
}
